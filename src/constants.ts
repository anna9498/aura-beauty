import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'base-makeup',
    name: '底妝系列',
    productCount: 32,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoy_uoleH-39OO_y2phOFE-EhvkZxRqlPP-DvLcvj3RmmFWP_3HXcd1ROnnaxaRc25RLCtHRksxFic71lsrUpMzTtSGFR7BoRJqw0BDKYv9lVMHUvY9bQtQEbbPLz-sI_yTDRMxRJHB06oTB6tGAP3taRG3LpdWh-I4yMu5X5bc2nkTsFWy2kaawdzydUulaa-hyJj0DrVN_5oYUDWpNmineFQ244R4wCEgLmgA0VTSvqMpy4Dv2iDAsliFAEPjh3bCYXDFuhxjsR3'
  },
  {
    id: 'eye-makeup',
    name: '眼部彩妝',
    productCount: 24,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVJNETFzMdGbB8f0K_2NJTm03B1pkFMsUDOef90Q79cYFt2Wm7DT6vpUkK2Pg5delGFdV-ScHnK341lw4udP_JTOgFgzrKjBiBLvH9hEbqgL__zBp9NN8H9ecFPA0fZiJSqdcik_8sTqNpdfl_zoeG73jxgM_26NJ9EAJEl20c_PdGQpbPMrXNDSNM2vnRTHZrLFrTRu6LGU3oU0mF0ZIjYTlNHQwhTRvHiAgdQUE_Bi2ZzDUZIDL0mD-hVyjMEOHBbzzcCAQ52ByV'
  },
  {
    id: 'skincare',
    name: '高效保養系統',
    productCount: 58,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIWmSWNv32MR48awz4OvKD9ijPrMcuc101fC8uCXUbWbyaXqpgFjQVGvBnIn5HUgJy5pzrqB0E0Dhb0me2UA-aSfigInCRucZJ7vyZMX6zGG07Hbq3bTYATTlZTVgA5-VFQF3DqVJi2CTtml3CckPMYOyc2ZZRJYjqfk2ODwanjPLhRJSz7sJk02MZ_2EEx08nYd-2jHWBtQ3fQIGTAYZ2XY5iRw7honjJj3WmSdP3UPIZTg6pa2kJBRIye6DlN_XLScb1HJnQZKCF'
  },
  {
    id: 'lip-care',
    name: '唇部修護',
    productCount: 41,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPoM1kYvjooECnX5_q27CZ5UNG3gkaf0RkLZuC3vLnGlMMDrHmRp6Bc4dkK8st42awCuxcOC_lU11dEHoRjCV2Ytcgn5-STXDWplvt6JpqImbYesEsQakPh8Psf9ZPJpm6nzhW3SlH3e5AAt_-iXr0ncP3t1ST62z-ah5lTpplLs6t9sJYB07YYgZ7eamU34xgH6EkztMyWX8rpOrRkotUwFqSS-b6bxvYPi4cG-Kfypp-6VWghdp6ReOHSf-FN3875GH8rCmdQVLT'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '光燦珍珠精華露',
    category: '高效保養',
    description: '提供極致的光度與亮澤。',
    price: 2850,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVADue8c1W8OMvvWHviqclFpejt9b1ihuOx9Gcnp1nXEoz6y-ntVN7GDwhH3g6edTfeZnGzfjbj9oD90bVDBi2CuWGT9Ywe9ty6KuS2iRaqbGeEBoVGfIDTgs0UlblHzV452Q9t_Iuf98g0Mxplh9ssi-mTofUXBCBKcHmeCa23WJYp-CbmqabTekVP6KCBAw0pb9fLqNi6SYO2VokmJI641A-krs3XJD0A92T75Av87hZwF-zjMcv521TN2C9ez8-CN7hdW0ZVXvP',
    spec: '30ml / 高效鎖水保濕'
  },
  {
    id: 'p2',
    name: '絲絨霧感唇膏',
    category: '唇部修護',
    description: '飽受好評的復古色。',
    price: 1280,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuobM5_s4o6oTVsrN7unnZciMDb-1X1H4_udihagwVcZuS4IEiHUcXyZfvD_vxog6tyTx22QlrVbAkYXnfugeXi7wilzshMmSHgVbQ-MbLBzQXU78VRL7kzDFAgXIqAKKD2fYZ0n8_oyNIPTO-uKnHyI3ESB6j1zz4Y1unYo8FKnhuRtDuL5DgvNyzuGfDsoIloDqk4xmk_cNne-ns10v1_vBQCK-5krM9T0DDzKBWEEMQ-oYGx1ieXcEoj5XfsGBD9pYMZhH8YCmF',
    spec: 'Dusty Rose / 限定色'
  },
  {
    id: 'p3',
    name: '晨間花園淡香水',
    category: '頂級香氛',
    description: '溫柔的花香開啟每一天。',
    price: 3600,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK4Sb05bqYzz43Wl0MiQD5QjkGDFQeP0psK2vxRv-FvbWkIx6ZpNWVuohSVYOjPY3Vhmzmv19Zbo21euxgwTh_uDiWDtChScRamLXJCUQKlM7lOg4aJWjxFOZRAmWXrUN4bTtQt83ZR1piI1cGKknLi1MTDGfQ-cY6s5mUBusVRt5dQ6MiroOlvPojUTFc9NQwMlUvjvmSQg8gcX07z2xmMVXKJaKdBKep4sdKBK-gP8ViMe4my6QQh15oAUIpyHggqwZPVYSMsRBY',
    spec: '50ml / 溫柔花香調'
  },
  {
    id: 'p4',
    name: '賦活晚安凍膜',
    category: '夜間修護',
    description: '夜間深層補水，賦活肌膚。',
    price: 2100,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAluegGtFzsd_0mp8FJEZl-4jfM1ID2TPwW8zvIufQKTPbK8O5Z48wcM3xTmI5kRGXfjW2xc08joQtLxEdh5fiRt1OD7a3rplLL04t0pRWwK2vPFcTYsRPv6Sh0jqsT0GIayTfRGxFNOj8vlzWUNDWbfx-vyHutqcCFk7iJ390cV2VfYC274xB6ji9KO8X3KxgIv-2iUzCg-RZjC8Ek5NibQEpnH42dEcJUq-Dd4tlMx_vHev09ifKiyDcuwqyZ_RjHN-mCVGWfRoPv',
    spec: '80ml / 夜間深層修護'
  }
];
