const panels = document.querySelectorAll(".panel");
//HTML deki tüm ".panel" sınıfına sahip divleri seçer ve bunları bir liste oalrak 'panels' değişkenine atar

panels.forEach((panel) =>  {
    //her bir panel için tek tek işlem yapılmasını sağlar
    panel.addEventListener("click", () => {
        //her panele basıldığında aşağıdaki kod bloğu çalışır
    removeActiveClasses();
    // tüm panelleri "active" sınıfı kaldırır (hepsi küçülür)
    panel.classList.add("active");
    // sadece tıklanan panele "active" sınıfı ekler (o panel büyür).

    });
});
const removeActiveClasses = () => {
    // "active" sınıflarını temizlemek içi  bir fonnksiyon tanımlanır.
    panels.forEach((panel) => {
     // tüm panelleri  dolaşır
        panel.classList.remove("active");
         // Her panelden "active" sınıfını siler (böylece sadece tıklanan kalır).

    });
};