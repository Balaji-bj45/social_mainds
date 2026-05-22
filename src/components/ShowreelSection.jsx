import React from "react";
import { Play } from "lucide-react";

function ShowreelSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-400/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
        <span className="inline-flex px-4 py-2 rounded-full bg-gray-50 border border-amber-200 text-sm font-medium text-amber-600 mb-6">
          Client Stories
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Our <span className="text-amber-500">Results</span> in Action
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
          See how brands and creators grow with Social Minds Chennai through
          real campaigns and client experiences.
        </p>

        {/* Video Placeholder */}
        <div className="relative rounded-3xl overflow-hidden aspect-video bg-black shadow-2xl">
          <button className="absolute inset-0 flex items-center justify-center group">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-xl group-hover:scale-110 transition">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

export default ShowreelSection;
