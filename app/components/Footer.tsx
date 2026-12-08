/*
 * Author: Munachi Amadike
 * Date: December 7th, 2026
 * Description: This is the footer that shows at the bottom of every page.
 *              It doesn't take any input, it just works out the current year.
 *              It outputs the site name, a credit to API Ninjas for the animal facts, and a note that photo credits are in the README.
 *              I added it to layout.tsx so it shows up everywhere.
 */

// Cached so the date is read once, not on every render
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

const Footer = async () => {
  const year = await getYear();

  return (
    <footer className="mt-auto border-t border-[#8D6E63]/20 bg-[#F9F7F1] px-8 py-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-2 text-sm text-[#5D5148] sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold text-[#2E7D32]">
          &copy; {year} Zoo From Your Couch
        </p>

        <p>
          Animal facts from{" "}
          <a
            href="https://api-ninjas.com/api/animals"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#2E7D32]"
          >
            API Ninjas
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
