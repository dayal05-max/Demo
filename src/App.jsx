
function App() {
 

  return (
    <>
    {/* // Quote */}
<div className="border-2 border-black mx-60 mt-8 rounded">
<div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-24 text-white flex justify-center items-center text-2xl font-bold "> News you can Trust.</div>
 {/* // Content */}
 <div className="text-center mt-6 mx-44 " >
  <p className="font-semibold text-lg">Stay up to date with the Latest!</p>
  <h3>Subscribe to our newsletter for the latest news straight into your inbox.</h3>
  <form>
    <input placeholder="dayaldan2020@gmail.com" className="bg-slate-200 w-full text-center rounded my-2 py-2" />
    <button className="bg-blue-500 w-full text-center py-2 rounded-full my-4 text-white">Subscribe Now</button>

  </form>
  <p className="my-4 text-sm">We value your privacy</p>
 </div>
</div>

    </>
  )
}

export default App
