// Example of using inline styles via the `style` attribute in JSX
function InlineStyle() {
  return (
    <div
      style={{
        backgroundColor: "lightyellow",
        padding: "10px",
        margin: "10px 0"
      }}
    >
      <h3 style={{ color: "darkorange" }}>
        Styled using Inline Styles
      </h3>
    </div>
  );
}

export default InlineStyle;
