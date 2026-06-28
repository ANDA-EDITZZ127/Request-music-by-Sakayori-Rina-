emailjs.init(
    "mhNeDAUHh_CPF75rt"
);

const music =
document.getElementById(
    "bgm"
);

const button =
document.getElementById(
    "musicButton"
);

let playing=false;

button.onclick=()=>{

    if(!playing){

        music.volume=0.15;

        music.play();

        button.innerText=
        "🔇 Mute";

        playing=true;

    }else{

        music.pause();

        button.innerText=
        "🔊 Music";

        playing=false;
    }
};

document
.getElementById(
    "requestForm"
)
.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        const params={

            from_name:
            document.getElementById(
                "from_name"
            ).value,

            from_email:
            document.getElementById(
                "from_email"
            ).value,

            song_name:
            document.getElementById(
                "song_name"
            ).value,

            message:
            document.getElementById(
                "message"
            ).value
        };

        emailjs.send(
            "service_0s19fjk",
            "template_7a6i0wx",
            params
        )

        .then(()=>{

            alert(
`✅ Terima kasih!
Request Anda berhasil dikirim.
Saya akan membacanya sesegera mungkin.`
            );

            document
            .getElementById(
                "requestForm"
            )
            .reset();

        })

        .catch(()=>{

            alert(
                "❌ Gagal mengirim request."
            );

        });

    }
);