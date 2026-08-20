/**
 * Footer — app footer with branding and current year.
 */
function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200/60 py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()}{' '}
          <span className="font-semibold text-gray-600">TaskFlow</span>. Built with care.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
