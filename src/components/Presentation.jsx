import image from "../assets/teamdev.webp"
function Presentation() {
  return (
    <main className="flex flex-row-reverse justify-center py-15 px-15 items-center gap-4 shadow-2xl bg-blue-900">
    <div>
      <img className=" w-100 h-80 rounded-xl " src={image} alt="dev" />
    </div>



    <div>
      <h1 className="text-center font-bold text-2xl" >
       TeamDev
      </h1>
      <p className="w-100 h-fit ">
       TeamDev  L'équipe qui transforme les idées en solutions numériques.
       Une équipe de développeurs passionnés par la technologie, la création web et l'innovation.
       Nous unissons nos compétences et notre créativité pour concevoir des applications et des expériences digitales modernes,
       performantes et adaptées à vos besoins.
      </p>
    </div>
    </main>
)}

export default Presentation
