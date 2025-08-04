var antrian = [];
var tambah = function(nama,antrian){
    antrian.push(nama);
    return antrian;
}

var proses = function(antrian){
    if(antrian.length == 0){
        console.log('tidak ada antrian');
    }else{
        antrian.shift(antrian);
        return antrian;
    }
}