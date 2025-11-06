const criceti = "https://api.pexels.com/v1/search?query=hamsters";

const ottieniFoto = function () {
  fetch(criceti, {
    headers: {
      Authorization: "3SGIllApuafNBq4BXYh7MDq9AVcoUFmiGb4VMOxiOA2ngtgH5vTqReAU",
    },
  })
    .then((res) => {
      console.log("RESPONSE", res);
      if (res.ok) {
        return res.json();
      } else {
        throw new Error(
          `Errore nella risposta ricevuta dal server: ${res.status}`
        );
      }
    })
    .then((photos) => {
      console.log(photos);
      return photos.json();
    });
};

const immagini = photos;
console.log(immagini);

ottieniFoto();

console.log(ottieniFoto.url);

const cambiafoto = document.getElementById("foto");

cambiafoto.innerHTML;
