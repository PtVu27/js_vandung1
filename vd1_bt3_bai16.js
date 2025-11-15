
function modifyText() {
    const textElements = document.querySelectorAll('.text-to-modify');
    
    const suffix = ' (đã sửa)';

    textElements.forEach(element => {
        let currentText = element.textContent;
        
        if (!currentText.endsWith(suffix)) {
            element.textContent = currentText + suffix;
        }
    });

}