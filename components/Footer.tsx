interface FooterProps {
  mode?: "home" | "quiz" | "answergrid" | "finished";
}


export default function Footer({
  mode = "home"
}: FooterProps) {


  const messages = {

    home: {
      panda: "🐼✨",
      title: "Welcome Champions!",
      text: "Get ready for a fun learning adventure! Every question makes you smarter 🌈"
    },


    quiz: {
      panda: "🐼🔥",
      title: "Keep Going!",
      text: "Think smart, stay confident, and show what you know! ⭐"
    },


    answergrid: {
      panda: "🐼🧠",
      title: "Choose Wisely!",
      text: "Every answer is a step closer to victory! You can do it! 💚"
    },


    finished: {
      panda: "🐼💚",
      title: "Thank You For Playing!",
      text: "Amazing job! Keep learning, keep smiling, and come back soon! ✨"
    }

  };


  const message = messages[mode];


  return (

    <footer
      className="
      w-full
      mt-auto
      py-6
      text-center
      rounded-t-3xl
      bg-gradient-to-r
      from-teal-200
      via-cyan-200
      to-teal-300
      shadow-[0_-5px_30px_rgba(45,212,191,0.5)]
      "
    >

      <div className="flex flex-col items-center">


        <div className="text-6xl animate-bounce">
          {message.panda}
        </div>


        <h2 className="
          text-2xl
          font-extrabold
          text-teal-900
        ">
          {message.title}
        </h2>


        <p className="
          text-lg
          font-semibold
          text-teal-800
          mt-2
        ">
          {message.text}
        </p>


        <p className="
          text-sm
          mt-3
          font-bold
          text-teal-900
        ">
          © {new Date().getFullYear()} Sisam Khadka
        </p>


      </div>

    </footer>

  );

}