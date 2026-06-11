const upload=document.getElementById("upload")
const cameraBtn=document.getElementById("cameraBtn")
const camera=document.getElementById("camera")
const snap=document.getElementById("snap")

const density=" .:-=+*#%@"

if(upload){

upload.onchange=e=>{

const file=e.target.files[0]

const reader=new FileReader()

reader.onload=ev=>{

localStorage.setItem("asciiImage",ev.target.result)

window.location="viewer.html"

}

reader.readAsDataURL(file)

}

}

if(cameraBtn){

cameraBtn.onclick=async()=>{

const stream=await navigator.mediaDevices.getUserMedia({video:true})

camera.srcObject=stream

camera.style.display="block"

}

}

if(snap){

snap.onclick=()=>{

const canvas=document.createElement("canvas")

canvas.width=camera.videoWidth
canvas.height=camera.videoHeight

const ctx=canvas.getContext("2d")

ctx.drawImage(camera,0,0)

const data=canvas.toDataURL()

localStorage.setItem("asciiImage",data)

window.location="viewer.html"

}

}

const ascii=document.getElementById("ascii")

if(ascii){

const src=localStorage.getItem("asciiImage")

const img=new Image()

img.onload=()=>render(img)

img.src=src

}

function render(img){

const width=400

const canvas=document.createElement("canvas")
const ctx=canvas.getContext("2d")

const ratio=img.height/img.width
const height=Math.floor(width*ratio*0.55)

canvas.width=width
canvas.height=height

ctx.drawImage(img,0,0,width,height)

let data=ctx.getImageData(0,0,width,height).data

let result=""

for(let y=0;y<height;y++){

for(let x=0;x<width;x++){

let i=(y*width+x)*4

let r=data[i]
let g=data[i+1]
let b=data[i+2]

let lum=(0.2126*r+0.7152*g+0.0722*b)/255

let index=Math.floor(lum*(density.length-1))

result+=density[index]

}

result+="\n"

}

ascii.textContent=result

}

const downloadTXT=document.getElementById("downloadTXT")

if(downloadTXT){

downloadTXT.onclick=()=>{

const blob=new Blob([ascii.innerText],{type:"text/plain"})

const url=URL.createObjectURL(blob)

const a=document.createElement("a")

a.href=url
a.download="ascii.txt"

a.click()

}

}

const downloadPNG=document.getElementById("downloadPNG")

if(downloadPNG){

downloadPNG.onclick=()=>{

const canvas=document.createElement("canvas")

const ctx=canvas.getContext("2d")

const lines=ascii.innerText.split("\n")

canvas.width=2000
canvas.height=lines.length*8

ctx.fillStyle="black"
ctx.fillRect(0,0,canvas.width,canvas.height)

ctx.fillStyle="white"
ctx.font="8px monospace"

for(let i=0;i<lines.length;i++){

ctx.fillText(lines[i],0,i*8)

}

const link=document.createElement("a")

link.download="ascii.png"
link.href=canvas.toDataURL()
link.click()

}

}
