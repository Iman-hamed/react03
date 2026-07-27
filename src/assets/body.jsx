import photo from './photo.jpg';
export default function Body () {
    return (
        <>
         <div  className="space-y-4 flex flex-row-reverse" >
         <div className='w-1/2 flex justify-center'>
            <img src={photo} className="w-64 h-auto" />
            
            </div>  
            <div className="w-1/2 space-y-4"> 
         <div className="bg-black m-20  ">
            <h3 className="text-orange-500 mt-20">AVAILABLE FOR WORK</h3>
           
         <h1 className="text-6xl font-bold mt-10"> Hi,im  <span className="text-orange-500">Eliott</span></h1>
         <p>
            Freelance ui/ux desiner & frontend ,<br/>
            developer. i design and build digital products<br/>
            that people love to use - fast,clean,and <br/> 
            accessible.
         </p>

         </div>

         <div  className="flex gap-4 mx-20 " >
          <button className="bg-white text-black px-4 py-2 rounded-2xl"> View my work </button>
          <button className="bg-black text-white px-4 py-2 rounded-2xl border border-white">Get in touch</button>
         </div>
         
         <div className="flex items-center gap-6 mx-20  ">
            <section>
                <h1 className="text-4xl font-bold">34+</h1>
            <h3>project done</h3>
            </section>
            <section>
                 <h1 className="text-4xl font-bold">21+</h1>
            <h3>happy clients</h3>
            </section>
            <section>
                <h1 className="text-4xl font-bold">5y</h1>
            <h3>experience</h3>
            </section>
            
           
            



         </div>
         </div>
         </div> 

        







        </>

    );
        }