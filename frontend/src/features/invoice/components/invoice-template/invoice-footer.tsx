export function InvoiceFooter() {
  return (
    <div className="footer">
      <div className="footer-left" style={{ width: "60%" }}>
        <div style={{ marginBottom: "4px", fontWeight: "bold" }}>توضیحات:</div>
        <div className="notes"></div>

        <div className="signature-area" style={{ marginTop: "15px" }}>
          <div className="signature-box" style={{ width: "100%" }}>
            <div style={{ fontWeight: "bold", marginBottom: "30px" }}>مهر و امضاء فروشنده:</div>
          </div>
        </div>
      </div>
      <div
        className="footer-right"
        style={{ width: "38%", borderRight: "1px solid #000", paddingRight: "8px" }}
      >
        <div style={{ marginBottom: "4px", fontWeight: "bold" }}>شرایط و نحوه فروش:</div>
        <div style={{ display: "flex", justifyContent: "center", margin: "8px 0" }}>
          <div className="checkbox-item">
            <div className="checkbox"></div>
            <div>نقدی</div>
          </div>
          <div className="checkbox-item">
            <div className="checkbox"></div>
            <div>غیر نقدی</div>
          </div>
        </div>

        <div className="signature-area" style={{ marginTop: "15px" }}>
          <div className="signature-box" style={{ width: "100%" }}>
            <div style={{ fontWeight: "bold", marginBottom: "30px" }}>مهر و امضاء خریدار:</div>
          </div>
        </div>
      </div>
    </div>
  );
}
