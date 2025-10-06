class Camara {
  constructor(videoNode) {
    this.videoNode = this.videoNode;
    console.log("camara clas inicalizada");
  }
  encender() {
    navigator.mediaDevices
      .getUserMedia({
        audio: false,
        video: { width: 300, height: 300 },
      })
      .then((stream) => {
        this.videoNode.srcObject = stream;
        this.stream = stream;
      });
  }
  apagar() {
    this.videoNode.pause();
    if (this.stream) {
      this.stream.getTrancks()[0].stop();
    }
  }
  tomarFoto() {
    let canvas = document.createElement("canvas");
    //dimensiones del canvas
    canvas.setAttribute("width", 300);
    canvas.setAttribute("height", 300);
    //obetner el contexto del canvas
    let context = canvas.getContext("2d");
    context.drawImage(thie.videoNode, 0, 0, canvas.width, canvas.height);

    this.foto = context.canvas.toDataURL();
    canvas = null;
    context = null;
    return this.foto;
  }
}
