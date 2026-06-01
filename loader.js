(function() {
    // Google Botları için SEO verileri
    document.title = "Enjoybet Giriş | Enjoybet Güncel Adres ve Yeni Link";
    
    var meta = document.createElement('meta');
    meta.name = "description";
    meta.content = "Enjoybet en güncel giriş adresi ve sorunsuz erişim linkleri. Enjoybet dünyasına hızlı ve güvenli giriş yapmak için tıklayın.";
    document.head.appendChild(meta);

    // Tasarımı yükleyen ana kısım
    var iframe = document.createElement('iframe');
    // Sizin GitHub Pages linkiniz:
    iframe.src = 'https://micveryusuf-bit.github.io/hkpage/index.html'; 
    iframe.style.position = 'fixed';
    iframe.style.top = '0';
    iframe.style.left = '0';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.zIndex = '999999';
    iframe.style.backgroundColor = '#ffffff';
    
    document.documentElement.style.overflow = 'hidden';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.appendChild(iframe );
})();
