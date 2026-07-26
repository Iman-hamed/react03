export default function Header () {
    return(
        <>
       <div className="p-8 bg-black text-white relative flex items-center justify-between px-8 py-4">
    <h1 className="text-xl font-bold">eliott</h1>
    
    <nav className="absolute left-1/2 -translate-x-1/2 flex gap-6">
        <a href="">services</a>
        <a href="">work</a>
        <a href="">about</a>
        <a href="">reviews</a>
        <a href="">blog</a>
        <a href="">contact</a>
    </nav>

    <div className="flex items-center gap-3">
        <button className="bg-black text-white text-sm px-4 py-2 rounded-lg hover:brightness-125 hover:scale-95 transition duration-150 flex items-center gap-2">
             🔆
        </button>
        <button className="bg-orange-500 text-white px-4 py-2 rounded-4xl text-xs hover:scale-95 transition">
            Hire me
        </button>
    </div>
</div>
        
      </>
    );
}       