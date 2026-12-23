// ─────────────────────────────────────────────────────────────
// HOW TO ADD NISHITA'S PHOTOS
// Drop image files into  src/photos/  named after a slot below, in kebab-case:
//   portrait            → src/photos/portrait.jpg
//   lapelCover          → src/photos/lapel-cover.jpg
//   koraP1              → src/photos/kora-p1.webp
// .jpg .jpeg .png .webp .avif all work. Any slot without a photo keeps its placeholder.
// Vite optimises and fingerprints the files at build time; no code changes needed.
// ─────────────────────────────────────────────────────────────

const local = import.meta.glob("../photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const kebab = (k: string) => k.replace(/([a-z])([A-Z0-9])/g, "$1-$2").replace(/([0-9])([A-Za-z])/g, "$1-$2").toLowerCase();

const byName: Record<string, string> = {};
for (const [path, url] of Object.entries(local)) {
  const name = path.split("/").pop()!.replace(/\.[^.]+$/, "").toLowerCase();
  byName[name] = url;
}

// AI placeholders from the original mockups, used until a real photo is added.
const base = {
  "portrait": "https://lh3.googleusercontent.com/aida-public/AB6AXuCLQwGCRG6vBJpoiUUBvYZvhzLG4z5qA4hPXwknwBloN3d0FQVwKob5N_Ok96YHbub9HWqKiPqeg2tTChC-X83rhwFBbDPja2LIEIaXUWH8cx0z6jPs67uaWsTZFpgH2KyVPVQr3INtba3bUD7qi-ViIE_1lSx3hAXtnmgoY0Zg_deYd9i1eyoPWFJSPBETHifrr5BnAA1a6D64-Kta0NFPYRgdIVjmFQDt6fyhrjg",
  "aboutPortrait": "https://lh3.googleusercontent.com/aida-public/AB6AXuC4j3N-1g6MO4sYCfUMUuccQTv_04i2k35FrnBYau9Gr3AZ282Hd1G6nAI5edYrKyukhL7sOpD6acJZqJAmThx1DUJ6t0aRWHBueuirfhclm7zifyeE84M7UAa26xV2oN5hmIER26kXv35r7Qpnra11z1FqNyckzUINbhU_DgVe52q66vBnpy3-jS9HAdUX9r_EGwqbjqrQYih2IITZUvxVYKyNFIbq6JYk5OMyKxA",
  "atelier": "https://lh3.googleusercontent.com/aida-public/AB6AXuDWUTO5N2XeUxV4M1aMWRtEzYzcswZ587K660Kb6oodHZi1yrDw99nGsVefp8T4B9YwPplN3qIKTVC4WT6sacYpZtCZu45T_o75Ae7MCGddykR7QHTlxKE2qZgK9jKsdFQL4ctsivtZaF_nlgt5WGuxDftqognvCj3CJpVN6NOSk6kFpdp_LLYWcpMctZfBhhKaRD8eD0EEDmCMH6RH9fLSDck5PzVa3pagYt3Ofuk",
  "table": "https://lh3.googleusercontent.com/aida-public/AB6AXuC66yYBuGV1PYOo0rmQGNwqK68JCcoliZxQeXc0otbo8PVR2OwOCa5MjA3WlTX2hJxd1TCqej1Zn0yhJI2yWUiu1UyUizp2IHPsL1nWEnqE5nAThApf-bUwaSmgzzduNbwilGiq_D-kwIZjDmiSaatRM1gNUd9aTqRfgs8S_AL_gzD86NrukYFEIFoWcxwHE48dS3tcoofw6G_LeRHGFGcDBGQUXA8079LuSytLRYA",
  "lapelCover": "https://lh3.googleusercontent.com/aida-public/AB6AXuCHnxBmwpq_1xb7P36Zh1qhmXf5J5xVZO2SROhbrk1S0rbCB0-H7L30X7rBmBnEgZxXvhzt_bVeAsn5g3hZYHNPuyEZXelfPQa9Bl1lxouams1-7G_RGv2oqeWKy3zdvKVtqciMNuxgjAtRYGU8cHo_A4eBPYbcQom6FML9e_2p0pavMd5FbLM3s2J-oGh0hEbf60GnZCvqQ_KJd5Ob0suv5nHwuAGcMViYp7wNHAs",
  "lapel1": "https://lh3.googleusercontent.com/aida-public/AB6AXuC0PIYWEFIy4Jkn36gbg1yq82rh8y5Ns8waKXU1yRz_XDl7je5TwHHhvoz60GYlAKzg2g87J4FaiPz602ezOckl5Xpcu3sHxL6RU45Fdq--uvxLWL8XSSPTKKDm49aSY4JVLQYVoDa-j97hfwAlYRn_etNqg1Z-qDjtf5CeNq3nnbHs-nB92AtVrqZtHa4urOJLS5Wuakzw0ZCZ1DlkvOgJR2VeX7Yp-a-i6Q8JvQE",
  "lapel2": "https://lh3.googleusercontent.com/aida-public/AB6AXuCYtAdwAAjp_3RX8Z-LkYsPs4JO70NGQm0nIxPeu1tkq_1CjCdgL--J74CQZDE0CC6uwclFsKtX36WzLqXSylkWBSasAawpPFQGhGvQeNR7AamKaoG1e5WMVz6CaPNnB-tKllWr7sgfbcepSxZvOfEAPriJ1eYRbJJe8c-0f9sjlXE-VtWS4e-yRWRzotsZT_IwV-Az5hO0SeaZxCTyb10TK1xUVS25qstk4gbdiJ8",
  "lapel3": "https://lh3.googleusercontent.com/aida-public/AB6AXuAqeHvfAVNj67ozlhAIuS4HGGEU0clXM99bvpAB3invs-Rk5XaYcMFLG8E4FfvhKqx_CpkV5WRxdfKBANnoBSXdMcWQQXo5HsKiIO96ixzvO-sgPA-hR0j4pABROascBTQROWcgT-1xMxCLDfj1Pc7tFbExJ-Ik9CjbmWzk2iifPxWApaAPE4dCKuJs0CLVBprCJdHBJf_s14VJh89CtJThvJ96d78tzIZMoaEUmrM",
  "lapel4": "https://lh3.googleusercontent.com/aida-public/AB6AXuBrFgmRjLRZAhuZFd4RiVClTroR04qqqjGZWs4OwKK0_WGzBfu31xBGo3b4WmT72cxmV0G0nol4m9mtjYwE7E6CCMXDu27XVZiNUAkFxcJRCzOV0Wm_Yj385HHRt9dbDoNyS2GQunUCs0inkGLPRl1ZIfTucDuRYPxhnQAmuzq1RAzRwa_2pzh6MIN8qT1j-jYOAg9orxlzLfHWSPaW_WcM7OKjaKKD59m3BgMknP0",
  "lapelP1": "https://lh3.googleusercontent.com/aida-public/AB6AXuCvjRhbdmXe3efcY-Bex1Z5fi5ZKFApsoJ7xpz7zp3z75PgIDL9RisCAheX2Z99z8n53tUhdwOgXojfNUNwJyeMtHJu2r6Xw2DLScEMqXHSny-rWSeRt3axWbpqPmfp6K2nFpR1z0xuckWGrfExo66w3Vb6JsEsDIIaZP-n4ElmvmGp6AfNDa2zjVUUCVO1NXzYypJBvlTcJYIBu5-iJGQxqNYkPsssd9u3_zGfrHY",
  "lapelP2": "https://lh3.googleusercontent.com/aida-public/AB6AXuCxxhm1aHDoR9xyXZXKbvRCdyGLHOfFfrue_oCncSsO3wZBW3Q2uBDZdw43tduZp4grn1RlJHIDSbxuhVuk5NPNroK7anbXwr2RWYTRXI_PUd3mSPhgzOS2lquwThwVOCqtwtltjzg3BFrEDXBJYyhhHTcZdbdYa5xg0E9lf3QUD_-L2SupqK4fUY6EoyB0Up4e_9hnyFtqFsJx7hIvUFXxv6IZR09E-aMVxZIKQ_Y",
  "lapelP3": "https://lh3.googleusercontent.com/aida-public/AB6AXuA_upK_YnbrYSbwOYYvz9AQIrAGGhGqXWgyLctrka3cTRho4_r_NGnYwjj1HbfDbkSZgp63cVi2hQ45xdnoMYMxaxMhJ0uOqfXqEv5feqW7wN0tN39LjbMpqXQd6_xLFS9IKiJNZpSIVPdpElwslWqShshMpJ1YJL3Ct9SgtfWN-mlbFMJ0nxYJ0v59dVwbNvN-Tj2KUUp3LWAi3T-HrvMlhvwHYXv6jL64B4LwH_Q",
  "lapelP4": "https://lh3.googleusercontent.com/aida-public/AB6AXuBN5L0mjZvjbrGOSks4Bt4yBemnTG156o2UoT1RI6BBTuv9xMNKfIQuVydamm5xGXCi_nhI7HgGMjQt4-shBlboeMOmpnQa0Q7HULuUYwi33WSDTK1TUNUqeq2sxiygvV2yIn3nYJRd7-XVWjxMe69mvrcYFs7O43GBZhQ6yG5Qhy3w6Z4A_iD6OLmV0a-IDpGq0djt1oVt-VZuTiHPqe3kNz4NNh8lFRTNOnxW6Ig",
  "lapelP5": "https://lh3.googleusercontent.com/aida-public/AB6AXuAbfblE1A6Wp23Qq_kOntealovGVgbFaymGvnaOVAsISKqfTfM9-0_ynUkdpjhtLDrAX1PmdzqbS-gPGZHl7tWjL-IoTpaQCbqVj55TUj1SvylzljfHeWpbiYFnpqAF03O65GAuuRyzyt-uNUUEtOsQ0h6oC44hCKiOzsKO1adTn8lg1bo9iGNXdHdtiSb7ChPGmXIQNH7djZTGT3M5mq4WzQxl70fvp5lt1O7EjpM",
  "koraCover": "https://lh3.googleusercontent.com/aida-public/AB6AXuCLzneLk0FNIpXSFMWl6S_zFfz9-jMMGA8thFyc6KPjkIBmTRD2FcM0hq9qZzKJ6Mahrniu1HEE-BcXuV4q-lHYCMauG5k17Zi2r_qZ5stkRg-JwgB3L0ct0JZfyVEGfbtNNKfYC-hgD1R5-GEUfayTGW8fspRVBsXFVROeLFcj5u1nF_c9fpyvqp6FW8UncMdKRrmfpFnBLqYnBq9C5vKgDAz74b7tRaZq9UNKkDs",
  "kora1": "https://lh3.googleusercontent.com/aida-public/AB6AXuCnQVEOP7UzsUxzxCWFbkKP49T-9UFziLHah700pHDJO-QRsLKqHSgf7z7Z3FeQ2thaujDztnyYxE-dicbyQEiTj_mncrzAYHF88iI18PT1fv04FaLhSaFm5rFMtLPdSoj0W9pOpcJ6EWYaKobt9Cr1M38Dt0TGzW1UxmZGTW2qJGOqqZpCDs-aE4J4Tto6JteSkabGPUVzIfBpGTcrYx2jIqmrCReQNWnbAcSjb0g",
  "kora2": "https://lh3.googleusercontent.com/aida-public/AB6AXuD7lhPJcXHAE-ywI7yrrvw2835-GJDR49uinu5W-LBhtUalqGckadFOeRPYOBJYqPh2MqfUduvkezb1MQPxGGsoxQs4REiCl8q8n3-MkBzIONJ-3dt47SHn559iyxYhr3qY32AEJpU17VxQVt9V7q9j3Lu0D5v3BtP7kDSZePq4MNvw9HWu1VJrxyBoCTcAp1jt_gIB3Ya99xH02VwAnE9H5d2JUx3YQZDQbLzSTaE",
  "kora3": "https://lh3.googleusercontent.com/aida-public/AB6AXuBDAmGnK4Pgp57K8X3tTjRXvRzDdfE2onmV1uWpWzeAV1o1_4dfEmEeA8AjCQ4EIktu7JUl24UKVOkQVWIVYwL2qVkKBkPRQs_PMZQL7xJMXmOnw86f8x8p6WX7qC95HCThevay_UhUmYXC9MsrRJGN6GQ5oBnoYxn4cHmyKdIfhDsH4Jjg4JdJw-8IksNIannE6ReXC8w_YX896TwMJ7dTIQaZmnLQyQq3FP9AM1U",
  "kora4": "https://lh3.googleusercontent.com/aida-public/AB6AXuBFM7-sJwIlqiGEkuZfyHsWXN4IBNOUCC4TUTx01HAiqo3PW4i3khJd18xSD3imoosNj3CFoaQsK2VoZenfxg_uwkvCilKDQ894mt--p1RJIXhT-YPMUSIALTqkG5JoM-CTTm0elHpuG-5KSlc9MnJnEcr5nu7QWYzxxUXNEetotoz3l9GqVkqiPUN34yb8zOyFvipb5WnZDhOWz-YFI_PIQ5sXsrIBl276TqywU_Y",
  "koraP1": "https://lh3.googleusercontent.com/aida-public/AB6AXuA6f2LF7pbQUtrml5o5-p44ODFZ6aSnom-cIUHaRpy7EMxaSJrwA-fCjcyFsKzSzP0GbAvmWS4iMrcuvDWBcxrJSRvifnNKKAJIWNkeqyjpmZ_-pgx0li33bijbOgn9cAMIVybwee_DP__c6XQlZMQvvWn0Nyiswi6UmNKkxwvRuPsRram_yBDdEiPQJZf4M_VrUcDN67OId8tyyUaRZCpT0YndIaSPqHOJ3nNuikk",
  "koraP2": "https://lh3.googleusercontent.com/aida-public/AB6AXuA3wmBmDscifhL06OCg--XOleL29jpozRZjMt5mgQ8sNlFkP_ruzKVWuO3JP-vJD1BY6SZMsdhdri-yfW6hDAr0qZvbRoRn4ZjwFOy56S7XbFzFa7XJGBRSLXowVxK2smM1nWSDqMmPusI6bODa34-CGpVGsQo_pb3o92EZa95s6i-hPwkb5_pZOz-JQhiIO3EBteaamKi5L5Z9PdVq3I-SvWK-OQoiHOQ87HeZ2mw",
  "koraP3": "https://lh3.googleusercontent.com/aida-public/AB6AXuAyQKdXCgFhgxcK65FsR3pxyXrD47T_rnS6-tLp5fFndkRE6BYzFu4G4xFKTjoLwN2LrCerrN11iDfFM4Vc8hdLn5CTCdH2J5X4GLG6nF2p7aYpF2mO91RNkQWI2KtAEZ2F2x3inyfJkBQP3Kn2eaF7acCyxqTyaDMPOkBvFUejijQO8YA2eChcRo8fXFx9ZzwUH9zXudMkbQOzS6nWV1CEzTeXQWtGT7EakG4bvBE",
  "koraP4": "https://lh3.googleusercontent.com/aida-public/AB6AXuA_V_DfKGQBn2FpBLZphM1Dy9OZIz4rdaFYurNLa3Gz8x5GDGCURWxPZXbI47ZoYR8OwtbvES_xIm-t1jNGYmrPZL8gBWEp83NM39FWT4dlM8Qc3I2zHw23W9BKa9u60Q3mW4qxdNmqqMAnZL34mrUnx8TxG6485LqGokaQasSrR7vcD0MJfRKK_30Tgm0y3yJR4Bh4wHs7R7RcopYTP66i-As5fTByw4meAndvHnI",
  "madderCover": "https://lh3.googleusercontent.com/aida-public/AB6AXuC-DPtYRIPcOZ12slmpRgT4h0aHWlc_tGL9iRHr7-zaVY5qC93WqzliiZN4Ycve_c76kRxRuCLmWnwds0j4PIOg8gbqbr_L3aDUQd96QWg2Oyps5w6E3jDAufTNJNRiyUEjzSc06MHJ5NQ5o7nHa-s65lwe1BufHM55fZ7SzvwYsPEzT03T27YR3evhzdbvtOnGh6jdrIqOrsy5JVA8xj4jZKuLpT2Qi3GIbr1_CHY",
  "madder1": "https://lh3.googleusercontent.com/aida-public/AB6AXuABfUdts_DNzL0njhWTMWKxiEy4xNDHLhNBthZbu_Uln-PflAYhuqM4IACSrKN-EBPt2igpx8BdfOad8Bv4NJ11U_xBsZwqH-VRV3klKUAONJKCmKV-eOSuSd_4h8eKvwZQ5UBQAd9R4yJg5zvqb_NQ8gFCAHSKxCKTs9aJPtVSmtdc3RI4CxIjwtppznA7m7TxF6h5lQALl0moWAaamlrG6zadFJdpz2vK-VmugpY",
  "madder2": "https://lh3.googleusercontent.com/aida-public/AB6AXuALTer_2pMbr19WCimDbNBabwQ5NAJZ1aVjGDuahET2CGxAYE7xVdG1FQ3h6m2FM2Xqa9e0VlI6f1I05K0bVSqi7O6MYzRKqly-BGu1PhOJebAKMUi0dJKKjrNc2dpm8UUpxIiKOxTtko3HRXAmmKpm3lC2Vbvwib96SDh3xYgVJcbRBWNd2Xc9w-5ZkeDohQlhaarkAChVhv_J_3n5H3NqhRP6u7hcvJ4BCR4gnJQ",
  "madder3": "https://lh3.googleusercontent.com/aida-public/AB6AXuBCMWiL6qSOwPVfgZUoX_stZ6uaoXJK3zIWoY-xytur-taPRPogawNTK9iggb4sCm-0wHDNjtLTaFpf4_lgH8aW-HgmnutlZa4VNItYrsFGXb67iJyXvicPZZ41GmW1oJD3jyVw0os6lBS-l032WtxKYo69_31l9FD01UJvkq1k4AjphqYN_OgxCvkL715NFEK-akr7K8e-w9D7U903Sb-LgQr6M1891PA6uIQ9d4M",
  "madder4": "https://lh3.googleusercontent.com/aida-public/AB6AXuBezoHSqdw64GyW3q126R1oybmnmvfYFGeB3ZhzxkDAcTkn4Dq7jF3UC_KYasFYXeAz_vXsXXe1jGR253JY-TAj9RCHZJZ-SttmJt1VDBozTIYf6p_u-vqS2YX5cgyuNgElb-0NezuS3E6q5LFNKw8Jj-30sL1iJIjsE9Zi0EQ-bflfWt-pVLkkqqeEY0Y9RKGRKB9BP44zzQhrd9ITrGCh2clbHXvB1ZsUsSshn0U",
  "madderP1": "https://lh3.googleusercontent.com/aida-public/AB6AXuAlT6IbrOnKK3DZRX_ttskuH6iHP9Y4ABbXxwFEydj2NoKPVYoSu17LNxEMF_f9NAG1UT_jpRKT0xaavi8is8Zcb3yLOaJ54_Yenv_QU7yRsPY4gMSGtw79XxwqweIRhpuQoWRJJ4y9RszbDnDpX3dN8R0OOq3x2dw5FEMtRiCbugaH43XkYHuhh7TudZ3xof1D0THpmwqP66T5eYOLbDUyxIP5sNBe_0K5YP-BBAk",
  "madderP2": "https://lh3.googleusercontent.com/aida-public/AB6AXuA6407FrIY4Os8Yt_vAcu4GSzPq0-eYxO6aLBFqRc3bIW_gFPpfbB1C1M81xmCzc7MCT7ett0Cr7YhDvHb5LoOLGAzO8PpWFAvnVHKS4SGV6JMlszPbUuQsbAVdWFUH4D2TmrbKWmGqQrYtsloVv01MAhZpI6k0t7hMgEQ4fy9aDM4-wqHSXyZxvRaAKJ8S-v-ZV9q-q5AQnhDqMhyALxJxGgjfulHyAhaWRs7cdS0",
  "madderP3": "https://lh3.googleusercontent.com/aida-public/AB6AXuB2_3xPOplMjgMQjQIg0eEhgjYLtAySqw6GxXy1ucd1Y32Te-BUxpKKQqTAiBP4x0YOpgJOpl_XYxQKg2Y1Wh543zUYfo5GzFaIgwZ1pYSHvLIzQWjw-g8zN33uaHEbv57ESA4YgAIs6CQ4yX_aoyVQ8ETkK2M8IlAfh1Uh6Yu-W5zwNA9ZBayw5hbqCqsZfx9O6NMU2S0lw_eZSnc3cW2wVDOTYtpq0achYEAirfA",
  "weightCover": "https://lh3.googleusercontent.com/aida-public/AB6AXuAmngzm8PoPTBV5rJUe0Hz3wj_kbLjPaBio5mgj0AAGf8ciLYRPsAkW2Ij5YawtunbB8ET09ogzQzBtXxaPHq6qkAcgBhx9GawLnnpxp3ezpeUX95jfjIczuB1diGjmyZW6VbL-KPhbfFHuOj6YN_z8pWEhhr-9rC6ETSpCCz04OGbvITi1a8DQyUHmJsIsIIJ49fUPMxqbDnfyvpPL2SiDPYi9q_Rrgt2Co3TOTJs",
  "weight1": "https://lh3.googleusercontent.com/aida-public/AB6AXuDwPTumgXYYizhOE67xMSnlmK6y9F4dIMvI6KiuzLMbVRR46WYvE1cOF-Opzx6fE_VevrbcqHQQRhTcEp4ae_4ANxjYudhEv2GuoveOidzKWIARO2IxazVN0WGB-xT6c6alyIm78O3EvEwsHpypJ-RgMTWRM0jkHbNTvjH4UR1UQHx6z8N86x9auCpgnoAhxMQdZjWn0T1bMiSCA23bKdQyCA4fizxTPlA2p3NddlQ",
  "weight2": "https://lh3.googleusercontent.com/aida-public/AB6AXuDcGUTo68TNLxF7PD32LQe51LExfJ80eiEN962EqUXyreDRgDm9CMHqCN-dzd8SD2V0XuzO4jPEm8PqfoLKlJyoMjDEzZWmMILUuXywmw2A12-MOGugSNUmOJfuARWRoY1aDEb7oFNjiitpgg4fZm7DdvIgyzmIsHpeG4y63Tk2VVyxNWgQW8eU1BviLklptfNHOPsWBkLYySr_S3u0_ZlAQle4K2ouGVbZxgpEe5M",
  "weight3": "https://lh3.googleusercontent.com/aida-public/AB6AXuAQxWv2AscUVss6nMFTHwvmP2xcoX-hOuBVYyYO6S3cPtNaMc2ddRxhS6tBbZKTUMR20IPHn5VCGJaAzrhMZBGzFZ3EAbhk0pi4EsnxcWEAamumhJBTuVFyboAqDPD6Z4oRb6C8bjseSPKvVKDmmZ7Fr5ShAxgplaOQYQBB2epgFj7l6zcBvifZCj052tNue1kDT6434EnRPWbN5S7pSRzWuvjkowP-n6FCjMIr1Iw",
  "weightP1": "https://lh3.googleusercontent.com/aida-public/AB6AXuCtRj44_KtCTEZwDQTzEFQ_zhxL2tHNi5JJC8QhfIPU_GO-Es716ldWxNdBsZi1NvtO5aQT7UzMOOAnmSQOnIkWr0is7BzyV0rDBkCbFxZgOoSdziNmzR-_VPfwqA8jECseSXgPLcI-cKvsfOXU17T37QBUjVAoO3ZssSKOmyjJutkkH4M_SGcg-7-2IcBSowswzPdherrWizRwSslYDsRJrA-LwakWcWi2cpzjEnY",
  "weightP2": "https://lh3.googleusercontent.com/aida-public/AB6AXuD_fbgqTKtKFFgRBoutiLU36W5n0MRPSHVFQq_B7ukvCr8kJ1_TCmkMDLEwFdbDt64IseCDZTMhE0FHSgSb_Q2Qcd35SPqDuMepTWmSaD7dhgDy9VDo2CwgmgK7WEeXzHZad6_sqyPmYsCi5uq8BQAU_1di_Kmc23w9DUQHmghOIJor5hRYekK4gYUj766wXWHMRxIOPREEnxi8X9LqumdTOIAjKZS9kErheru81Y4",
} as const;

// Slots for Illustration, Draping, Digital and Industry. Until real photos are added
// they borrow the closest existing placeholder.
const sections = {
  illus1: base.weightP1, illus2: base.lapelP1, illus3: base.madderP1, illus4: base.lapel1,
  illus5: base.madder1, illus6: base.kora1, illus7: base.weight2, illus8: base.lapel3,
  drape1Toile: base.lapelP2, drape1Fit: base.koraP2, drape1Final: base.lapel2, drape1Detail: base.lapelP4,
  drape2Toile: base.kora3, drape2Fit: base.koraP1, drape2Final: base.koraCover, drape2Detail: base.koraP4,
  digital1Render: base.weightCover, digital1Real: base.weight2,
  digital2Render: base.weight3, digital2Real: base.weightP2,
  flat1: base.lapelP3, flat2: base.weight3, flat3: base.lapelP1, flat4: base.madderP1,
  board1: base.madderP2, board2: base.koraP3,
  industry1a: base.atelier, industry1b: base.lapelP5,
  industry2a: base.madder2, industry2b: base.madderP3,
  industry3a: base.weight1, industry3b: base.kora2,
  industry4a: base.table, industry4b: base.madder4,
};

const placeholders = { ...base, ...sections };

type Slot = keyof typeof placeholders;

export const img = Object.fromEntries(
  (Object.keys(placeholders) as Slot[]).map((k) => [k, byName[kebab(k)] ?? placeholders[k]])
) as Record<Slot, string>;

/** Slots still showing a placeholder (handy for checking what's left to shoot). */
export const missingPhotos = (Object.keys(placeholders) as Slot[]).filter((k) => !byName[kebab(k)]).map(kebab);
