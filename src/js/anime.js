const slider = document.getElementById("slider");
    let current = 0;
    const total = slider.children.length;

    function showSlide(index) {
      if (index >= total) current = 0;
      else if (index < 0) current = total - 1;
      else current = index;
      slider.style.transform = `translateX(-${current * 100}%)`;
    }

    function nextSlide() {
      showSlide(current + 1);
    }

    function prevSlide() {
      showSlide(current - 1);
    }

    // Auto slide every 5s
    setInterval(nextSlide, 10000);