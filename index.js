function selectAllInView() {
    const photosInView = document.querySelectorAll('div.QcpS9c.ckGgle');
    const lastPhoto = photosInView[photosInView.length - 1];

    let checkedItems = 0;
    photosInView.forEach((photo) => {
        if (photo.ariaChecked === 'false') {
            photo.click();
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
