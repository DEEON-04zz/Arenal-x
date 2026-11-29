class Leyenda:
    def __init__(self, nombre, apellido , dorsal):
        self.nombre = nombre
        self.apellido  = apellido
        self.dorsal = dorsal

    def descripcion(self):
        print('mi jugador es {self.nombre} {self.apellido} y su dorsal es {self.dorsal}')


jugador = Leyenda('Leo', 'Messi', '10')
jugador1 = Leyenda('Cristiano', 'Ronaldo', '7')
jugador2 = Leyenda('Neymar', 'Jr', '10')
jugador.descripcion()
jugador1.descripcion()
jugador2.descripcion()