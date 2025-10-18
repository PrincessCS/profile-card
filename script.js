document.addEventListener("DOMContentLoaded", () => {
    const timeEl = document.getElementById("user-time");
    const avatarImage = document.getElementById("userAvatar");
    const avatarUpload = document.getElementById("avatarUpload")
    timeEl.textContent = `Time: ${Date.now()} milliseconds`;

    const savedAvatar = localStorage.getItem("userAvatar")
    if(savedAvatar){
        avatarImage.src = savedAvatar
    }

    avatarUpload.addEventListener("change", (e) => {
        const file = e.target.files[0]
        if(file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const imageData = e.target.result;
                avatarImage.src = imageData;
                localStorage.setItem("userAvatar", imageData)
            };
            reader.readAsDataURL(file)
        }  
    })
})