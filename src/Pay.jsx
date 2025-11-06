import { useRef, useState } from "react";
import Icon from "./assets/ntech portalimages/pngtree-file-upload-icon-png-image_4717174.jpg";

function Pay() {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  // Handle upload button click
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a temporary preview URL
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
    }
  };

  return (
    <div className="pay">
      <div className="pur">Complete your Purchase</div>
      <p className="sec">Secure checkout for your Selected Courses</p>
      <br />

      <div className="form">
        <label>
          <p className="form-name">First Name</p>
          <br />
          <input type="text" required className="dd" />
        </label>

        <label className="name">
          <p className="form-name">Last Name</p>
          <br />
          <input type="text" required className="last" />
        </label>
        <br />
        <br />
        <label>
          <p className="form-name">E-mail</p>
          <br />
          <input type="text" required className="dd" />
        </label>

        <label className="name">
          <p className="form-name">Phone Number</p>
          <br />
          <input type="text" required className="last" />
        </label>

        <label className="form-name">
          <p className="form-name">Payment Method</p>
          <input
            type="text"
            className="payment"
            value="BANK TRANSFER"
            id="value"
            readOnly
          />
        </label>

        <label className="form-name">
          <p className="form-name">Account Number</p>
          <input type="text" className="payment" />
        </label>

        <label className="form-name">
       <p className="form-name">Bank Name</p>
  <select className="payments">
    <option value="">-- Select Bank --</option>
    <option value="access">Access Bank</option>
    <option value="citibank">Citibank</option>
    <option value="ecobank">Ecobank</option>
    <option value="fidelity">Fidelity Bank</option>
    <option value="firstbank">First Bank of Nigeria</option>
    <option value="fcmb">FCMB</option>
    <option value="gtbank">GTBank</option>
    <option value="heritage">Heritage Bank</option>
    <option value="keystone">Keystone Bank</option>
    <option value="polaris">Polaris Bank</option>
    <option value="stanbic">Stanbic IBTC Bank</option>
    <option value="standardchartered">Standard Chartered Bank</option>
    <option value="sterling">Sterling Bank</option>
    <option value="union">Union Bank</option>
    <option value="uba">UBA</option>
    <option value="unity">Unity Bank</option>
    <option value="wema">Wema Bank</option>
    <option value="zenith">Zenith Bank</option>
  </select>
</label>


        <label className="form-name">
          <p className="form-name">Specify your payment amount</p>
          <input type="text" className="payment" />
        </label>

        <input type="button" value="Pay via Bank Transfer" className="btn" />
      </div>

      <div className="upload">
        {/* Show preview if available, else show upload icon */}
        {preview ? (
          <img src={preview} alt="Receipt Preview" className="Icon-preview"/>
        ) : (
          <img src={Icon} alt="Upload Icon" className="Icon" />
        )}
        <span className="upload-text">Upload Image</span>
      </div>

      {/* Hidden file input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {/* Upload button */}
      <button
        type="button"
        className="upload-button"
        onClick={handleUploadClick}
      >
        Upload Receipt
      </button>
    </div>
  );
}

export default Pay;
