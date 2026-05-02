const createButtonDel = function () {
    const btnDel = document.createElement('button');
    btnDel.append('X');
    btnDel.style.color = 'red';
    btnDel.style.marginLeft = '5px';
    btnDel.onclick = function (e) {
        const li = e.target.parentElement;
        const id = li.dataset.id;
        firm.removeEmployee(id);
        li.remove();
        statistic();
    }
    return btnDel;

}