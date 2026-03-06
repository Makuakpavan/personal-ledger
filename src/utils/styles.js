import { COLORS } from "../constants";

export const btnStyle = (primary) => ({
  padding: "10px 20px",
  borderRadius: 8,
  border: primary ? `1px solid ${COLORS.gold}` : `1px solid #2a2a2a`,
  background: primary ? "rgba(201,169,110,0.1)" : "transparent",
  color: primary ? COLORS.gold : "#666",
  cursor: "pointer",
  fontFamily: "monospace",
  fontSize: 12,
  letterSpacing: "0.08em",
  transition: "all 0.2s",
});

export const globalStyles = `
  *{box-sizing:border-box;margin:0;padding:0;}
  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:#0f0f0f;}
  ::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:2px;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
  .card{background:#0e0e0e;border:1px solid #1c1c1c;border-radius:12px;padding:20px;animation:fadeUp 0.4s ease both;}
  .card:hover{border-color:#252525;transition:border-color 0.3s;}
  .tab{background:none;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-family:monospace;font-size:11px;letter-spacing:0.08em;transition:all 0.2s;color:#555;white-space:nowrap;}
  .tab.active{background:#1a1a1a;color:#c9a96e;border:1px solid #2a2a2a;}
  .tab:hover:not(.active){color:#888;}
  .prog{height:5px;background:#1a1a1a;border-radius:3px;overflow:hidden;margin-top:8px;}
  .prog-fill{height:100%;border-radius:3px;transition:width 0.8s ease;}
  .icon-btn{background:none;border:none;cursor:pointer;padding:4px 8px;border-radius:4px;font-size:13px;transition:opacity 0.2s;opacity:0.4;}
  .icon-btn:hover{opacity:1;}
  .grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;}
  .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  @media(max-width:700px){
    .grid-4{grid-template-columns:1fr 1fr;}
    .grid-2{grid-template-columns:1fr;}
    .header-row{flex-direction:column;gap:16px;}
    .header-nw{text-align:left!important;}
    .tabs-row{overflow-x:auto;padding-bottom:4px;}
  }
  @media(max-width:420px){
    .grid-4{grid-template-columns:1fr 1fr;}
  }
  input:focus,select:focus{border-color:#c9a96e!important;}
  input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
`;
