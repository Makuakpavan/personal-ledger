import { useState, useCallback, lazy, Suspense } from "react";
import { useLedgerData } from "../hooks/useLedgerData";
import { useModalState } from "../hooks/useModalState";
import { useTransactionActions } from "../hooks/useTransactionActions";
import { useGoalActions } from "../hooks/useGoalActions";
import LoadingSpinner from "./shared/LoadingSpinner";
import { COLORS, INITIAL_STATE, fmt } from "../constants";
import { globalStyles } from "../utils/styles";

// Lazy load tab components
const OverviewTab = lazy(() => import("./tabs/OverviewTab"));
const CashflowTab = lazy(() => import("./tabs/CashflowTab"));
const SpendingTab = lazy(() => import("./tabs/SpendingTab"));
const GoalsTab = lazy(() => import("./tabs/GoalsTab"));

// Lazy load modal components
const AddTransactionModal = lazy(() => import("./modals/AddTransactionModal"));
const AddGoalModal = lazy(() => import("./modals/AddGoalModal"));
const EditGoalModal = lazy(() => import("./modals/EditGoalModal"));
const DeleteConfirmModal = lazy(() => import("./modals/DeleteConfirmModal"));

export default function Ledger() {
  const [tab, setTab] = useState("overview");
  const [data, setData] = useState(INITIAL_STATE);

  const ledgerData = useLedgerData(data);
  const modalState = useModalState();
  const transactionActions = useTransactionActions(
    setData,
    modalState.setModal,
    modalState.setForm,
  );
  const goalActions = useGoalActions(
    setData,
    modalState.setModal,
    modalState.setForm,
  );

  const handleAddTransaction = useCallback(() => {
    transactionActions.addTransaction(modalState.form);
  }, [transactionActions, modalState.form]);

  const handleDeleteTransaction = useCallback(
    (id) => {
      modalState.setDeletingId(id);
    },
    [modalState],
  );

  const handleConfirmDelete = useCallback(() => {
    transactionActions.deleteTransaction(modalState.deletingId);
    modalState.setDeletingId(null);
  }, [transactionActions, modalState]);

  const handleAddGoal = useCallback(() => {
    goalActions.addGoal(modalState.form);
  }, [goalActions, modalState.form]);

  const handleUpdateGoal = useCallback(() => {
    goalActions.updateGoal(modalState.modal, modalState.form);
  }, [goalActions, modalState.modal, modalState.form]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        color: COLORS.text,
        fontFamily: "monospace",
      }}
    >
      <style>{globalStyles}</style>

      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(201,169,110,0.04) 0%,transparent 55%), radial-gradient(ellipse at 80% 90%, rgba(107,138,122,0.03) 0%,transparent 55%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1080,
          margin: "0 auto",
          padding: "28px 18px",
        }}
      >
        {/* Header */}
        <div
          className="header-row"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 32,
            animation: "fadeUp 0.5s ease both",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.22em",
                color: COLORS.dim,
                textTransform: "uppercase",
                marginBottom: 5,
              }}
            >
              PERSONAL LEDGER
            </div>
            <h1
              style={{
                fontFamily: "Georgia,serif",
                fontSize: 28,
                fontWeight: 400,
                color: COLORS.text,
                lineHeight: 1.1,
              }}
            >
              Financial Overview
            </h1>
            <div
              style={{
                fontSize: 10,
                color: COLORS.faint,
                marginTop: 5,
                letterSpacing: "0.1em",
              }}
            >
              March 2026 · Live data
            </div>
          </div>
          <div className="header-nw" style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: 10,
                color: COLORS.dim,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 3,
              }}
            >
              Net Worth
            </div>
            <div
              style={{
                fontFamily: "Georgia,serif",
                fontSize: 32,
                color: COLORS.gold,
              }}
            >
              {fmt(ledgerData.netWorth)}
            </div>
            <div
              style={{
                fontSize: 11,
                color: ledgerData.nwChange >= 0 ? COLORS.green : COLORS.red,
                marginTop: 3,
              }}
            >
              {ledgerData.nwChange >= 0 ? "↑" : "↓"}{" "}
              {fmt(Math.abs(ledgerData.nwChange))} this month
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div
          className="tabs-row"
          style={{ display: "flex", gap: 6, marginBottom: 24 }}
        >
          {["overview", "cashflow", "spending", "goals"].map((t) => (
            <button
              key={t}
              className={`tab ${tab === t ? "active" : ""}`}
              onClick={() => setTab(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === "overview" && (
          <Suspense fallback={<LoadingSpinner />}>
            <OverviewTab
              data={data}
              totalIncome={ledgerData.totalIncome}
              totalExpenses={ledgerData.totalExpenses}
              savings={ledgerData.savings}
              savingsRate={ledgerData.savingsRate}
              runway={ledgerData.runway}
              netWorthData={ledgerData.netWorthData}
              onAddTransaction={modalState.openAddTx}
              onDelete={handleDeleteTransaction}
            />
          </Suspense>
        )}

        {tab === "cashflow" && (
          <Suspense fallback={<LoadingSpinner />}>
            <CashflowTab cashflowData={ledgerData.cashflowData} />
          </Suspense>
        )}

        {tab === "spending" && (
          <Suspense fallback={<LoadingSpinner />}>
            <SpendingTab spendingCategories={ledgerData.spendingCategories} />
          </Suspense>
        )}

        {tab === "goals" && (
          <Suspense fallback={<LoadingSpinner />}>
            <GoalsTab
              goals={data.goals}
              savings={ledgerData.savings}
              onEdit={modalState.openEditGoal}
              onDelete={goalActions.deleteGoal}
              onAdd={modalState.openAddGoal}
            />
          </Suspense>
        )}
      </div>

      {/* Modals */}
      {modalState.modal === "addTx" && (
        <Suspense fallback={null}>
          <AddTransactionModal
            form={modalState.form}
            setF={modalState.setF}
            onAdd={handleAddTransaction}
            onClose={modalState.closeModal}
          />
        </Suspense>
      )}

      {modalState.modal === "addGoal" && (
        <Suspense fallback={null}>
          <AddGoalModal
            form={modalState.form}
            setF={modalState.setF}
            onAdd={handleAddGoal}
            onClose={modalState.closeModal}
          />
        </Suspense>
      )}

      {modalState.modal?.startsWith("editGoal:") && (
        <Suspense fallback={null}>
          <EditGoalModal
            form={modalState.form}
            setF={modalState.setF}
            onUpdate={handleUpdateGoal}
            onClose={modalState.closeModal}
          />
        </Suspense>
      )}

      {modalState.deletingId && (
        <Suspense fallback={null}>
          <DeleteConfirmModal
            onConfirm={handleConfirmDelete}
            onClose={() => modalState.setDeletingId(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
