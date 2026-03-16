(function () {
  var accordions = document.querySelectorAll("[data-pb-accordion]");
  if (!accordions.length) {
    return;
  }

  function setContentHeight(item, isOpen) {
    var content = item.querySelector(".pb-accordion__content");
    if (!content) {
      return;
    }

    if (isOpen) {
      content.style.maxHeight = content.scrollHeight + "px";
      return;
    }

    content.style.maxHeight = content.scrollHeight + "px";
    requestAnimationFrame(function () {
      content.style.maxHeight = "0px";
    });
  }

  accordions.forEach(function (accordion) {
    accordion.querySelectorAll(".pb-accordion__item").forEach(function (item) {
      setContentHeight(item, item.classList.contains("is-open"));
    });

    accordion.addEventListener("click", function (event) {
      var button = event.target.closest(".pb-accordion__header");
      if (!button || !accordion.contains(button)) {
        return;
      }

      var item = button.closest(".pb-accordion__item");
      if (!item) {
        return;
      }

      var isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      button.setAttribute("aria-expanded", String(!isOpen));
      setContentHeight(item, !isOpen);
    });
  });
})();
