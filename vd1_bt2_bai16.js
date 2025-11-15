
function changeBackgroundColor() {
    const inputElement = document.getElementById('colorInput');
    
    const colorValue = inputElement.value.trim();
    
    const bodyElement = document.body;
    
    if (colorValue) {
        bodyElement.style.backgroundColor = colorValue; 
        
    } else {
        alert('Vui lòng nhập mã màu (ví dụ: red, blue, black, , #ff0000ff, rgba(51, 0, 255, 1), #000000ff)');
    }
}