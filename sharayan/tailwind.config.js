/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    colors:{

      textColor: '#263238',
      secondColor: '#2E3F59',
      mainColor: '#F7BA34',
      mainLight: 'rgba(255, 213, 95, 0.16)',
      mainWhite: '#E0E0E0',
      bgGray: 'rgba(224, 224, 224, 0.2)',
      backGray:'#F6F6F6',
      videoButton: 'rgba(255, 199, 39, 0.68)',
      textYellow: 'rgba(255, 199, 39, 1)',
      bronzs: 'rgba(247, 130, 72, 1)',
      bronze: 'rgba(220, 49, 61, 1)',
      silvers: 'rgba(214, 214, 214, 1)',
      silvere: 'rgba(118, 117, 117, 1)',
      golds: 'rgba(255, 213, 95, 1)',
      golde: 'rgba(217, 157, 23, 1)',
      diamonds: 'rgba(73, 189, 202, 1)',
      diamonde: 'rgba(46, 63, 89, 1)',
      specials: 'rgba(92, 217, 66, 1)',
      speciale: 'rgba(68, 113, 58, 1)',
      borderGray: '#DBDBDB',
      gray2: 'rgba(193, 193, 193, 1)',
      textGray: '#929292',
      redBg: 'rgba(255, 0, 18, 1)',
      navbarGray:'#929292',
      filterGray:'#e6e6e6',
      midGray:'#c1c1c1',
      darkBlue:'#03194E',
      black:'#000000',
      white:'#ffffff',
      picblue: '#002786',
      lightBlue:'#4B78CE',
      mainRed: '#FB0606',
      buttonRed: '#FB064F',
      mainGreen: '#46AE32',
      mainyellow: '#FFD704',
      lightGray:'#CED5E5',
      
      Orange2: '#FF5E04',
      lightBlue2: '#E8EEFF',
      borderGray2: '#8196B663',


      mainColor2: '#184548',
      nextColor: '#BD9F3F',
      darkGreen2: '#0F2B2D',
      backGreen2: 'rgba(24, 69, 72, 0.53)',

      borderT:'rgba(224, 224, 224, 0.16)',
      verifyBg:'rgba(129, 150, 182, 0.16)',
      
      darkGray:'#696969',
      red:'#E50000',
      green:'#0F9B0C',
      tripDone:'#FFBD14',
      linkBlue: '#0889A5',
      navyBlue:"#0D296E",
      inputBorder:'rgba(129, 150, 182, 0.39)',     
    },
    fontFamily: {
      IRANYekanExtra :["IRANYekanExtra","sans-serif"],
      IRANYekanBold :["IRANYekanBold","sans-serif"],
      IRANYekanMedium :["IRANYekanMedium","sans-serif"],
      IRANYekanLight :["IRANYekanLight","sans-serif"],
      IRANYekanNormal :["IRANYekanNormal","sans-serif"],
      TimesNewRoman :["TimesNewRoman","sans-serif"],
    },
    extend: {
      boxShadow: {

        'button': '0px 3px 16px 1px rgba(105, 167, 156, 0.25)',
        'navbar': '0px 4px 50px 0px rgba(224, 224, 224, 0.49)',
        'box': '0px 2px 22px 0px rgba(0, 0, 0, 0.07)',
        'small': '0px 3px 16px 1px rgba(255, 199, 39, 0.27)',
        'row': '0px 1px 30px 5px rgba(166, 166, 166, 0.15)',
        'yellow': '0px 3px 16px 1px #FFC72745',
        '3xl': '0px 2px 20px 0px rgba(105, 105, 105, 0.28)',
        'bigbox': '0px 4px 10px 0px rgba(0, 0, 0, 0.16)',
        'smallyellow': '0px 3px 16px 1px rgba(255, 199, 39, 0.27)',





        '4xl': '6px 6px 0px 0px rgba(255, 255, 255, 1)',
        '4xl2': '0px 6px 0px 0px rgba(255, 255, 255, 1)',
        '5xl': '4px 5px 0px 0px rgba(255, 255, 255, 1)',
        '6xl': '0px -129px 0px 0px rgba(255, 122, 255, 1)',
        'sidbar-shadow': '0px 4px 50px 0px rgba(214, 222, 240, 1)',
        'norm-shadow' : '0px 2px 20px 0px rgba(105, 105, 105, 0.28)',
        'main-shadow' : '0px 0px 25px 0px rgba(105, 105, 105, 0.09)',
        'search-shadow' : '0px 4px 10px 0px rgba(214, 222, 240, 1)',

        'newsBoxShadow':'0px 2px 20px rgba(105, 105, 105, 0.28)',
        'yellowShadow':'0px 0px 8px rgba(224, 193, 93, 0.69)',
        'white-shadow':'0px 2px 20px rgba(105, 105, 105, 0.28)',
        'price-shadow':'0px 0px 50px rgba(24, 69, 72, 0.4)',
        'login-box':' 0 2px 50px 0 rgba(0, 0, 0, 0.07)',
        'dropbox-shadow' : '0 1px 30px 5px rgba(166, 166, 166, 0.15), 0 1px 30px 5px rgba(166, 166, 166, 0.15)',
      },
      backgroundImage: {
        'ThingPic1-bg': "url('./assets/img/UserImg/ThingPic1.png')", 
        'ThingPic2-bg': "url('./assets/img/UserImg/ThingPic2.png')",
        'ThingPic3-bg': "url('./assets/img/UserImg/ThingPic3.png')",
        'ThingPic5-bg': "url('./assets/img/UserImg/ThingPic5.png')",  
        'hero-pattern': "url('./assets/img/UserImg/map.png')",
        'topbox-background':"url('./assets/img/SingleBack.jpg')",
        'contact-background':"url('./assets/img/contactBanner.jpg')",
    
      },
    },
  },
  plugins: [],
}

