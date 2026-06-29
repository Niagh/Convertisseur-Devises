import './App.css'

function App() {
    const devises = [
        { code: 'EUR', nom: 'Euro', taux: 1 },
        { code: 'USD', nom: 'Dollar américain', taux: 1.08 },
        { code: 'GBP', nom: 'Livre sterling', taux: 0.85 },
        { code: 'JPY', nom: 'Yen japonais', taux: 170.12 },
        { code: 'TST', nom: 'Devise de test', taux: 2.5 }
    ]
    const convertir = () => {
        const montant = parseFloat(document.getElementById('montant').value)
        const deviseDepart = document.getElementById('deviseDepart').value
        const deviseArrivee = document.getElementById('deviseArrivee').value
        const zoneResultat = document.getElementById('resultat')

        if (isNaN(montant) || montant <= 0) {
            zoneResultat.textContent = 'Veuillez saisir un montant valide.'
            return
        }

        const depart = devises.find(devise => devise.code === deviseDepart)
        const arrivee = devises.find(devise => devise.code === deviseArrivee)

        const montantEnEuro = montant / depart.taux
        const montantConverti = montantEnEuro * arrivee.taux

        zoneResultat.textContent = `${montant} ${deviseDepart} = ${montantConverti.toFixed(2)} ${deviseArrivee}`
    }

    const inverserDevises = () => {
        const depart = document.getElementById('deviseDepart')
        const arrivee = document.getElementById('deviseArrivee')

        const ancienneDeviseDepart = depart.value
        depart.value = arrivee.value
        arrivee.value = ancienneDeviseDepart
    }

    const effacer = () => {
        document.getElementById('montant').value = ''
        document.getElementById('resultat').textContent = ''
    }

    return (
        <main className="page">
            <section className="carte">
                <h1>Convertisseur de devises</h1>

                <label htmlFor="montant">Montant</label>
                <input
                    id="montant"
                    type="number"
                    placeholder="Ex : 100"
                />

                <label htmlFor="deviseDepart">Devise de départ</label>
                <select id="deviseDepart">
                    {devises.map(devise => (
                        <option key={devise.code} value={devise.code}>
                            {devise.code} - {devise.nom}
                        </option>
                    ))}
                </select>

                <label htmlFor="deviseArrivee">Devise d'arrivée</label>
                <select id="deviseArrivee">
                    {devises.map(devise => (
                        <option key={devise.code} value={devise.code}>
                            {devise.code} - {devise.nom}
                        </option>
                    ))}
                </select>

                <div className="boutons">
                    <button onClick={convertir}>Convertir</button>
                    <button onClick={inverserDevises} type="button">Inverser</button>
                    <button onClick={effacer} type="button">Effacer</button>
                </div>

                <div id="resultat"></div>

                <p className="info-taux">Les conversions utilisent des taux fixes.</p>
                <p className="infor-taux" style={{ display: "none" }}>info-taux</p>
            </section>
        </main>
    )
}

export default App