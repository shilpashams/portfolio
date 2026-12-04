export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Shilpa Sharma. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
