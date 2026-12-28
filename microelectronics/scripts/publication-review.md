# Yayın incelemesi · Publication review

## Türkçe

1. [Haftalık denetimde](https://github.com/harranemlab/harranemlab.github.io/actions/workflows/microelectronics-audit.yml) en güncel çalıştırmanın özetini açın. Pazartesi 07.23 Türkiye saati için planlanan denetim ilgili dosyalar ana dalda değiştiğinde de çalışır. Denetim rapor üretir. Kataloğa yazma yetkisi yoktur.
2. Her profil için Crossref ve OpenAlex’te kaynak başına en çok 12 yeni tarihli sonuç taranır. ORCID bulunmadığında tam ad eşleşmesi yalnızca bir ipucudur. Aynı DOI için olası grup yazarları birlikte gösterilir. Crossref’te dergi makalesi olarak doğrulanamayan DOI’ler inceleme listesine ayrılır. Sonuçlar sınırlıdır. Eksik kayıtlar için DOI ile arama yapın.
3. [Editör araçlarında](https://harranemlab.github.io/microelectronics/tr/updates/) araştırmacıyı seçin. Makale DOI’sini girin veya ORCID taraması başlatın. İkinci kaynak seçeneği DOI’leri OpenAlex’e iletir. Açık erişim bağlantısının doğru sürüme ulaştığını ve lisans koşullarını kontrol edin. Bir bağlantının bulunmaması erişimin ücretli olduğunu göstermez.
4. Yazarları, kurumu, dergiyi, başlığı ve tarihi yayıncı kaydından doğrulayın. Başlığa dayalı alan önerilerini kontrol edin. Açık erişim ve alan önerileri inceleme amaçlıdır ve otomatik yayımlanmaz. Yalnızca doğrulanan makaleleri işaretleyip JSON dosyasını indirin. Güncel kayıtlarla karşılaştırarak mevcut eklemeleri koruyun. Ortak yazarlı yayını tek DOI ile saklayın. Site sorumlusu onayladığı dosyayı `microelectronics/data/reviewed.json` yoluna kaydedip sürüm denetimine eklediğinde makaleler ek listede görünür.
5. Bağlantı raporunda özgün adresin yanında ilgili DOI, grup profili, özgeçmiş veya kaynak sayfası yer alır. Erişimin engellenmesi, geçici ağ hatası ve yönlendirme durumlarını ayrıca inceleyin. Kaynakları değiştirmeden önce hedefi açarak doğrulayın.

## English

1. Open the latest [weekly audit](https://github.com/harranemlab/harranemlab.github.io/actions/workflows/microelectronics-audit.yml) summary. The job is scheduled for Mondays at 04:23 UTC and runs after relevant changes on the main branch. It has read-only access.
2. Each profile is searched for up to 12 recent results per source in Crossref and OpenAlex. A name-only match is tentative. Possible group authors are combined by DOI. Records without a Crossref journal article match are held for manual checks. This is a bounded search. Use a DOI for omitted records.
3. In [Editor tools](https://harranemlab.github.io/microelectronics/en/updates/), select the researcher and enter the DOI or use the ORCID search. The second source option sends DOIs to OpenAlex. Verify the version and licence of any open copy. Missing links do not establish that a work is paywalled.
4. Check the publisher record for authors, affiliation, journal, title and publication date. Review the title-based area suggestions. Suggested areas and access links are previews only. Select only verified articles and download the JSON file. Compare with the latest records to preserve previous approvals and keep one entry per DOI. A maintainer reviews and commits `microelectronics/data/reviewed.json` to publish these additions separately.
5. The link report pairs original URLs with related DOIs, local profiles, CVs or the page where a link occurs. Review blocked requests, temporary errors and redirects separately. Confirm each destination before replacing a source.

## Kaynaklar · References

[Crossref REST](https://www.crossref.org/documentation/retrieve-metadata/rest-api/) · [OpenAlex filters](https://help.openalex.org/api/filtering/) · [OpenAlex limits](https://help.openalex.org/api/authentication/)
