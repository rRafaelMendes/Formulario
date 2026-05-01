document.querySelector('.container').addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const categoria = document.getElementById('categoria').value;
    const descricao = document.getElementById('descricao').value;
    const codigodebarras = document.getElementById('codigodebarras').value;
    const preco = document.getElementById('preco').value;
    const fornecedor = document.getElementById('fornecedor').value;
    const quantidade = document.getElementById('quantidade').value;
    const datadevalidade = document.getElementById('datadevalidade').value;

    const produto = {
        nome,
        categoria,
        descricao,
        codigodebarras,
        preco,
        fornecedor,
        quantidade,
        datadevalidade
    };

    const nomeArquivo = nome ? nome.replace(/\s+/g, '_') : 'produto';

    // Salvar JSON
    const jsonBlob = new Blob([JSON.stringify(produto, null, 2)], { type: 'application/json' });
    const urlJson = URL.createObjectURL(jsonBlob);
    const aJson = document.createElement('a');
    aJson.href = urlJson;
    aJson.download = `${nomeArquivo}/${nomeArquivo}.json`; // Nota: a maioria dos navegadores não permite criar pastas automaticamente, isso salva com prefixo ou sugere o nome.
    aJson.click();
    URL.revokeObjectURL(urlJson);

    // Salvar Imagem
    const imagemInput = document.getElementById('imagemproduto');
    if (imagemInput.files && imagemInput.files.length > 0) {
        const file = imagemInput.files[0];
        const extensao = file.name.split('.').pop();
        const urlImagem = URL.createObjectURL(file);
        const aImagem = document.createElement('a');
        aImagem.href = urlImagem;
        aImagem.download = `${nomeArquivo}/${nomeArquivo}.${extensao}`;
        aImagem.click();
        URL.revokeObjectURL(urlImagem);
    }
});
