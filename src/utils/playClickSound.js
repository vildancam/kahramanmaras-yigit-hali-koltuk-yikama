export default function playClick(){
  try{
    const audio = new Audio('/src/assets/sounds/click.mp3')
    audio.volume = 0.15
    audio.play().catch(()=>{})
  }catch(e){
    // ignore
  }
}
