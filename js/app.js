const tabs = document.querySelectorAll('.bt div, .right');

tabs.forEach(tab => {
    const link = tab.querySelector('a');

    link.addEventListener('click', () => {
        document.querySelectorAll('.bt a, .right a')
            .forEach(a => a.classList.remove('active'));

        link.classList.add('active');
    });
});


document.getElementById('contactBtn').addEventListener('click', function (e) {
    e.preventDefault();

    Swal.fire({
        title: 'Contact Me',
        html: `
            <p>Email: <a href="mailto:yasin.araad@gmail.com" style="color: #ff8000ff;">yasin.araad@gmail.com</a></p>
            <p>Phone: <a href="tel:+93766694988" style="color: #ff8000ff;">+93 766694988</a></p>
        `,
        imageUrl: 'img/port.png',
        imageWidth: 120,
        imageHeight: 120,
        imageAlt: 'Profile Image',
        customClass: {
            image: 'swal-circle-img',      // تصویر گرد
            popup: 'swal-dark-popup'       // پس‌زمینه تیره
        },
        confirmButtonText: 'Close'
    });
});




document.addEventListener("DOMContentLoaded", () => {

  /* ===== h1 typing animation ===== */
  const h1 = document.getElementById("ya");
  const text = h1.textContent;
  h1.textContent = "";

  let index = 0;

  function typeH1() {
    if (index < text.length) {
      h1.textContent += text.charAt(index);
      index++;
      setTimeout(typeH1, 120);
    } else {
      showOthers();
    }
  }

  /* ===== show other elements from center ===== */
  function showOthers() {
    const elements = document.querySelectorAll(".appear");
    elements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add("show");
      }, i * 150);
    });
  }

  typeH1();
});



document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("rightBox");

  // بعد از لود صفحه
  setTimeout(() => {
    box.classList.add("show");
  }, 300);
});


document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".text-reveal");

    elements.forEach(el => {
        const text = el.textContent;
        el.textContent = "";

        [...text].forEach((letter, index) => {
            const span = document.createElement("span");
            span.textContent = letter === " " ? "\u00A0" : letter;
            span.style.animationDelay = `${index * 0.08}s`;
            el.appendChild(span);
        });
    });
});




document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".ptab button");

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            buttons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");
        });
    });
});
