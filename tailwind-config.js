tailwind.config = {
    theme: {
        extend: {
             gridTemplatesColumns: {
            'auto': 'repeat(auto-fit, minmax(200px, 1fr))'

        },
        fontFamily: {
            "outfit": ["Outfit", "sans-serif"],
            "ovo": ["Ovo", "serif"]
        },
        animation: {
            spin_slow: 'spin 10s linear infinite'
        },
        colors: {
            lightHover: '#fcf4ff',
            darkHover: '#2a004a',
            darkTheme: '#11001f'


            },
            boxShadow: {
                'black': '4px 4px 0 #000',
            'white': '4px 4px 0 #fff',
                
        }
    }

        },
       darkMode: 'selector'
}