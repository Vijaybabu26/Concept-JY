
export default function Footer() {
  return (
    <footer className="bg-brandDark border-t border-white/10 py-12 text-center text-gray-500 text-sm">
      <h3 className="text-2xl font-bold text-white mb-2">Concept.jy</h3>
      <p className="mb-4">Vijay Babu – Full Stack Developer</p>
      <p>&copy; {new Date().getFullYear()} Concept.jy. All rights reserved.</p>
    </footer>
  );
}