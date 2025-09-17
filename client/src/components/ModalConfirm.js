function ModalConfirm({ onCancel, onConfirm }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ background: "#fff", padding: 20, borderRadius: 8 }}>
        <p>Bạn có chắc muốn xóa?</p>
        <button onClick={onCancel}>Hủy</button>
        <button onClick={onConfirm} style={{ marginLeft: 10 }}>
          Xóa
        </button>
      </div>
    </div>
  );
}

export default ModalConfirm;
