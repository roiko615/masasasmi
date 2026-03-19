// 非表示のファイル入力要素を表示させてファイルを選択可能にする
function showFileInput() {
    const inputs = document.querySelectorAll('input[type="file"]');
    inputs.forEach(input => {
        input.style.display = 'block';
        input.style.visibility = 'visible';
        input.style.opacity = '1';
        input.style.width = '200px';
        input.style.height = '50px';
    });
    console.log(`${inputs.length}個のファイル入力要素を表示しました`);
}
showFileInput();