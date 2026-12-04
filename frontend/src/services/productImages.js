
const images = {
    // Sarees
1: "https://www.meenabazaar.shop/cdn/shop/files/5_f2234555-eccc-4c3d-b78e-c7a0cbfaad1c.jpg?v=1775213884&width=1024",
5: "https://palkhifashion.com/cdn/shop/files/midnight-bloom-black-floral-embroidered-saree-set-with-designer-blouse-palkhi-fashion-houston-3417555.jpg?v=1775618889&width=1646",

// New Sarees
16: "https://itokri.com/cdn/shop/files/red-handloom-pure-katan-silk-kaduwa-zari-buti-banarasi-saree-02-sarees-144.jpg?crop=center&height=2000&v=1763104125&width=2000",
17: "https://images.cbazaar.com/images/kanchipuram-zari-cream-silk-saree-with-blouse-for-traditional-women-sadsf7398-u.jpg",
18: "https://cdn.swadeshonline.com/v2/patient-paper-41f385/swad-p/wrkr/products/pictures/item/free/original/swadesh/471006419/0/6mFc5wcpP7-471006419001_FV.jpg",
19: "https://odette.in/cdn/shop/files/RHL103_2_1400x.jpg?v=1685940389",
20: "https://itokri.com/cdn/shop/files/3T1A6158_1dd3b09f-6fc8-4934-b4b8-0a16a0b0caf2.jpg?v=1755081927",
21: "https://www.joshindia.com/cdn/shop/products/1005_1.jpg?v=1644241967",
22: "https://www.meenabazaar.shop/cdn/shop/files/5_f2234555-eccc-4c3d-b78e-c7a0cbfaad1c.jpg?v=1775213884&width=1024",
23: "https://yourstore.io/api/uploads/607a6edd0e7a3b69278c05ea/products/1673594203577-117876.jpg",

// Tops
2: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800",
24: "https://assets.digitalcontent.marksandspencer.app/images/w_2560%2Cq_auto%2Cf_auto/SD_10_T83_5388D_Z0_X_EC_90/Pure-Cotton-Crew-Neck-T-Shirt",
25: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800",
26: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=800",
27: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800",
28: "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=800",
29: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800",
30: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
31: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=800",
32: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",

    // Existing products
    2: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800",
    3: "https://vivika.fashion/cdn/shop/files/040A5695.jpg?v=1718798616&width=1445",
    4: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800",

    // 10 different Kurti catalogue images
    6: "https://vivika.fashion/cdn/shop/files/040A5695.jpg?v=1718798616&width=1445",
    7: "https://shopforaurelia.com/cdn/shop/files/23AUA14498-507458_5_20266480-2e02-4dbf-8e88-644eb24f7638.jpg?v=1768563535&width=1500",
    8: "https://cdn.sareeka.com/image/cache/data2023/cotton-grey-printed-floor-length-kurti-261426-1000x1375.jpg",
    9: "https://itokri.com/cdn/shop/files/red-block-print-cotton-line-kalamkari-kurta-04-kurtas-776.jpg?crop=center&height=2000&v=1774906328&width=2000",
    10: "https://diademstore.com/cdn/shop/files/ChatGPTImageMay7_2026_02_24_33PM_1200x1200.png?v=1778144278",
    11: "https://aruwafashion.com/cdn/shop/files/MG_7915copy.webp?v=1753353489&width=1080",
    12: "https://sutionline.in/cdn/shop/files/1_0c354c5a-d2aa-4ece-a2fc-c5188f370217.webp?v=1736419393&width=1200",
    13: "https://textildealcdn.sgp1.cdn.digitaloceanspaces.com/uploads/1661848987-VINK-BY-KINTI-SIMPLE-COTTON-KURTI-WHOLESALE-PRICE-5.jpeg",
    14: "https://www.trendphoria.com/cdn/shop/products/1004-AT-035692-RED._1.jpg?v=1685704925",
    15: "https://peachmode.com/cdn/shop/files/1_SVC-15400-GREEN-PEACHMODE_dd2f2946-bd2d-48cd-b7dd-f808ea94f148.jpg?v=1704368710&width=2000",


    // Accessories
4: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800",
33: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800",
34: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800",
35: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800",
36: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800",
37: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800",
38: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
39: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800",
40: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800",
41: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800",
};

export function getProductImage(product) {
    return images[product?.product_id] ||
        "https://placehold.co/600x750/f5e9e9/873f5a?text=ELEGANCE+BOUTIQUE";
}
