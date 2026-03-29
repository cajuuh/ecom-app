export const CHECKOUT_MOCK_HTML = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; padding: 24px; background-color: #ffffff; color: #0f172a; margin: 0; }
        .header { text-align: center; margin-bottom: 24px; }
        .header h2 { margin: 0; color: #0f172a; font-size: 20px; }
        .total { font-size: 26px; font-weight: bold; margin-top: 8px; color: #0f766e; min-height: 32px; }
        .form-group { margin-bottom: 16px; }
        label { display: block; margin-bottom: 6px; font-size: 14px; font-weight: 600; color: #334155; }
        input { width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 16px; box-sizing: border-box; background-color: #f8fafc; }
        input:focus { outline: none; border-color: #0f766e; }
        .row { display: flex; gap: 12px; }
        .col { flex: 1; }
        .btn-submit { margin-top: 12px; width: 100%; padding: 14px; background-color: #0f766e; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: bold; cursor: pointer; }
        .btn-submit:active { background-color: #0d9488; }
    </style>
</head>
<body>
    <div class="header">
        <h2>Pagamento Simulado</h2>
        <div class="total" id="total-amount"></div>
    </div>
    <form onsubmit="event.preventDefault(); window.ReactNativeWebView.postMessage('FINISH_CHECKOUT');">
        <div class="form-group">
            <label>Nome no Cartão</label>
            <input type="text" placeholder="Nome como impresso" required />
        </div>
        <div class="form-group">
            <label>Número do Cartão</label>
            <input type="tel" placeholder="0000 0000 0000 0000" maxlength="19" required />
        </div>
        <div class="row">
            <div class="col form-group">
                <label>Validade</label>
                <input type="text" placeholder="MM/AA" maxlength="5" required />
            </div>
            <div class="col form-group">
                <label>CVV</label>
                <input type="tel" placeholder="123" maxlength="4" required />
            </div>
        </div>
        <button type="submit" class="btn-submit">Pagar e Finalizar</button>
    </form>
</body>
</html>
`;
