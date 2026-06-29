// ImagePreview.js
import { useParams } from "react-router-dom";
import TopBar from "../components/TopBar";
export default function ImagePreview() {
  const { url } = useParams();
  return (
    <div className="screen">
      <TopBar title="Image" />
      <img src={decodeURIComponent(url)} alt="" style={{ width: "100%", borderRadius: 16, marginTop: 20 }} />
    </div>
  );
}
