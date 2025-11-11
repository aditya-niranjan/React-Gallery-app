import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";



const GalleryPh = (props) => {
  const { data, getdata, prev, next, index,Remove} = props;


  
return (
    <div className="w-full h-screen bg-black p-5 flex flex-col items-center justify-center gap-5">
      <div className="flex gap-15">
        <button
        onClick={getdata}
        className="text-3xl capitalize bg-green-700 px-6 py-3 border-2 cursor-pointer rounded-full font-bold"
      >
        Get Data
      </button>
      <button
        onClick={Remove}
        className="text-3xl capitalize bg-green-700 px-6 py-3 border-2 cursor-pointer rounded-full font-bold"
      >
        Remove-All
      </button>
      </div>

      <div className="conatiner w-full h-[70vh] flex flex-wrap  justify-center p-5 gap-10 overflow-auto bg-black rounded-3xl border-2 border-amber-50">
        {data && data.length > 0 ? (
          data.map((elem, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center">
             <a href={elem.url}>
               <LazyLoadImage
              effect="blur"
                loading="lazy"
                className="w-[220px] h-[300px] object-cover rounded-2xl"
                src={elem.download_url}
                alt={elem.author}
              />
             </a>
              <h2 className="font-semibold text-white text-2xl text-center mt-2">
                {elem.author}
              </h2>
            </div>
          ))
        ) : (
          <h1 className="text-white text-3xl">NO DATA AVAILABLE</h1>
        )}
      </div>

      <div className="flex gap-20">
        <button
          onClick={prev}
          className="text-3xl px-4 py-2 rounded-2xl bg-yellow-600 font-bold capitalize"
        >
          Previous
        </button>
        <h1 className="text-2xl text-white">Page: {index}</h1>
        <button
          onClick={next}
          className="text-3xl px-4 py-2 rounded-2xl bg-yellow-600 font-bold capitalize"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default GalleryPh;
