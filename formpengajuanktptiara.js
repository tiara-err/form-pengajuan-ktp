document.getElementById("formKTP").addEventListener("submit", function(e) {
    e.preventDefault();

    //nopendaftaran
    for (let i = 1; i <= 5; i++) {
        document.getElementById("out" + i).value =
            document.querySelector(`input[name='nomorPendaftaran${i}']`).value;
    }

    //nama,alamat,dll
    document.getElementById("outNama").value =
        document.querySelector("input[name='nama']").value;

    document.getElementById("outAlamat").value =
        document.querySelector("textarea[name='alamat']").value;

    document.getElementById("outProvinsi").value =
        document.querySelector("select[name='provinsi']").value;

    document.getElementById("outKota").value =
        document.querySelector("input[name='Kota']").value;

    document.getElementById("outKec").value =
        document.querySelector("input[name='Kec.']").value;

    //jk
    let jk = document.querySelector("input[name='jk']:checked");
    document.getElementById("outJK").value = jk ? jk.value : "-";

    //tempattanggallahir
    document.getElementById("outTempat").value =
        document.querySelector("input[name='Tempat Lahir']").value;

    document.getElementById("outTanggal").value =
        document.querySelector("input[name='tl']").value;

    //kelengkapanberkas
    let berkas = [];
    document.querySelectorAll("input[name='KelengkapanBerkas']:checked")
        .forEach(el => berkas.push(el.value));

    document.getElementById("outBerkas").value = berkas.join(", ");

    //foto
    let fileInput = document.querySelector("input[name='file']");
    let file = fileInput.files[0];

    if (file) {
        let reader = new FileReader();

        reader.onload = function(e) {
            document.getElementById("outFoto").src = e.target.result;
        };

        reader.readAsDataURL(file);
    }

    document.querySelector("table").style.display = "none";
    document.getElementById("halamanHasil").style.display = "block";
});