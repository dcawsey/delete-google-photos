function selectAllPhotos() {
    const viewablePhotos = document.querySelectorAll('div.QcpS9c.ckGgle');
    const lastPhoto = viewablePhotos[viewablePhotos.length - 1];

    let checkedItems = 0;
    viewablePhotos.forEach((element) => {
        if (element.ariaChecked === 'false') {
            element.click();
            checkedItems++;
        }
    });

    lastPhoto.scrollIntoView({ behavior: 'instant' });
    return checkedItems;
}

function runAsync() {
    function loop() {
        const checkedItems = selectAllPhotos();
        if (checkedItems > 0) {
            setTimeout(loop, 500); // wait 100ms before next loop
        }
    }

    loop(); // kick off
}
