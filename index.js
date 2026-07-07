const master = document.getElementById("masterplay")
const backward = document.getElementById("back")
const forward = document.getElementById("forw")
const song1 = document.getElementById("s7")
const song2 = document.getElementById("s6")
const song3 = document.getElementById("s5")
const song4 = document.getElementById("s4")
const song5 = document.getElementById("s8")
const song6 = document.getElementById("s9")
const song7 = document.getElementById("s0")

let songIndex = 0
let songs=[
    new Audio('songs/song.mp3'),
    new Audio('songs/song.mp3'),
    new Audio('songs/song.mp3'),
    new Audio('songs/song.mp3'),
    new Audio('songs/song.mp3'),
    new Audio('songs/song.mp3'),
    new Audio('songs/song.mp3')

    
]
alert(`click the songs cover to play songs!
    the 4 cover img have the songs!
    `)
let audioElement = songs[songIndex]

master.addEventListener("click", function(){
    if(audioElement.paused){
        audioElement.play()
        master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`
    }else{
        audioElement.pause()
        master.innerHTML = `<i class=" far fa-3x fa-play-circle"></i>`
    }
   
})


backward.addEventListener("click", function(){
    audioElement.pause()
    if(songIndex==0){
        songIndex = songs.length -1
         
    }else{
        songIndex--
    }

    audioElement = songs[songIndex]
    audioElement.currentTime=0
    audioElement.play()
    master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`

    
})


forward.addEventListener("click",function(){
    audioElement.pause()

    if(songIndex == 0){
        songIndex = songs.length - 1

    }
    else{
        songIndex--
    }

    audioElement = songs[songIndex]
    audioElement.currentTime=0
    audioElement.play()
    master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`
})


song1.addEventListener("click",function(){
    audioElement.pause()
    audioElement = songs[2]
    audioElement.currentTime = 0
    audioElement.play()
    master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`


})


song3.addEventListener("click",function(){
    audioElement.pause()
    audioElement = songs[0]
    audioElement.currentTime = 0
    audioElement.play()
    master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`

   
})


song4.addEventListener("click",()=>{
    audioElement.pause()
    audioElement = songs[1]
    audioElement.currentTime =0
    audioElement.play()
    master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`
 

})

song2.addEventListener("click",()=>{
    audioElement.pause()
    audioElement = songs[3]
    audioElement.currentTime = 0
    audioElement.play()
    master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`

})


song5.addEventListener("click",()=>{
    audioElement.pause()
    audioElement = songs[4]
    audioElement.currentTime = 0
    audioElement.play()
    master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`

})

song6.addEventListener("click",()=>{
    audioElement.pause()
    audioElement = songs[5]
    audioElement.currentTime = 0
    audioElement.play()
    master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`

})

song7.addEventListener("click",()=>{
    audioElement.pause()
    audioElement = songs[6]
    audioElement.currentTime = 0
    audioElement.play()
    master.innerHTML = `<i class=" far fa-3x fa-pause-circle"></i>`

})
















