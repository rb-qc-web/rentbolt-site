"use client";

// Shown for the moment it takes to check a remembered sign-in, instead of
// flashing the password form at someone who is already signed in.
export default function AdminRestoring() {
  return (
    <main aria-busy="true" style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#F8FAFC" }}>
      <span className="rb-admin-spin" aria-label="Loading" style={{
        width: 28, height: 28, borderRadius: "50%",
        border: "3px solid #E2E8F0", borderTopColor: "#1F3FBF",
        animation: "rb-admin-spin .8s linear infinite", display: "block",
      }} />
      <style>{"@keyframes rb-admin-spin { to { transform: rotate(360deg); } }"}</style>
    </main>
  );
}
