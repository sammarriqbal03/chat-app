// FilePreview.js
import { useParams } from "react-router-dom";
import TopBar from "../components/TopBar";
export default function FilePreview() {
  const { url } = useParams();
  return (
    <div className="screen">
      <TopBar title="File" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        <img className="illus" src="https://cdn-icons-png.flaticon.com/512/337/337946.png" alt="" />
        <a href={decodeURIComponent(url)} target="_blank" rel="noreferrer" className="btn-gradient"
          style={{ marginTop: 20, textAlign: "center", textDecoration: "none", display: "inline-block" }}>Download File</a>
      </div>
    </div>
  );
}
