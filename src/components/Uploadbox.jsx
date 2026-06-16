export default function UploadBox() {
  return (
    <div className="max-w-xl mx-auto border-2 border-dashed rounded-2xl p-12 text-center">
      <p>Drag & Drop Image Here</p>

      <input
        type="file"
        className="mt-4"
      />
    </div>
  );
}