/*
 * Author: Munachi Amadike
 * Date: December 7th, 2026
 * Description: This is the loading page for /animals/[id].
 *              Next.js shows it automatically while the animal's details are still being fetched.
 *              It takes no input and does no processing.
 *              It outputs a pulsing gray placeholder shaped like the real page so nobody sees a blank screen.
 */

const Loading = () => {
  return (
    <main
      className="max-w-5xl mx-auto w-full p-6"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading animal details...</span>

      <div className="animate-pulse space-y-6">
        {/* Title */}
        <div className="h-9 w-2/3 rounded-lg bg-[#E8E1D6] sm:w-1/3" />

        {/* Photo grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="aspect-square rounded-xl bg-[#E8E1D6]" />
          ))}
        </div>

        {/* Details */}
        <div className="space-y-3">
          <div className="h-4 w-full rounded bg-[#E8E1D6]" />
          <div className="h-4 w-5/6 rounded bg-[#E8E1D6]" />
          <div className="h-4 w-2/3 rounded bg-[#E8E1D6]" />
        </div>
      </div>
    </main>
  );
};

export default Loading;
