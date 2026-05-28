function initialize() {
  console.log("Extension initialized");
}

// ฟังก์ชันสำหรับค้นหา (ทำงานร่วมกับ metadata_provider)
function customSearch(query, options) {
  console.log("Searching for:", query);
  // ตรงนี้คือที่ที่คุณใส่ API ค้นหาของคุณ
  return []; 
}

// ฟังก์ชันสำหรับดาวน์โหลด (ทำงานร่วมกับ download_provider)
function download(trackId, quality, outputPath, progressCallback) {
  console.log("Downloading track:", trackId);
  // ตรงนี้คือที่ที่คุณใส่ Logic การดาวน์โหลดไฟล์
  return { success: false, error: "Not implemented yet" };
}

registerExtension({
  initialize: initialize,
  customSearch: customSearch,
  download: download
});
