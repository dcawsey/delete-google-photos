function selectAllInView() {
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

function loop() {
    const checkedItems = selectAllInView();
    if (checkedItems > 0) {
        setTimeout(loop, 500);
    }
}

loop();
