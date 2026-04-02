import React, { useState } from 'react';
import { 
  Button, 
  Dialog, 
  DialogBody, 
  DialogFooter, 
  OverlayToaster, 
  Position, 
  Intent, 
  Alert,
  Tooltip
} from '@blueprintjs/core';

// Create a toaster instance
const AppToaster = OverlayToaster.create({
    position: Position.TOP,
});

function FeedbackDemo() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isAlertOpen, setIsAlertOpen] = useState(false);

    const showToast = (intent, message) => {
        AppToaster.show({
            intent,
            message,
            icon: intent === Intent.SUCCESS ? 'tick-circle' : 'warning-sign',
        });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '0.5rem' }}>
            {/* Toast Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Button 
                    intent={Intent.SUCCESS} 
                    icon="notifications" 
                    onClick={() => showToast(Intent.SUCCESS, "Operácia úspešne dokončená!")}
                >
                    Zobraziť Úspech
                </Button>
                <Button 
                    intent={Intent.DANGER} 
                    icon="error" 
                    onClick={() => showToast(Intent.DANGER, "Vyskytla sa chyba pri spracovaní.")}
                >
                    Zobraziť Chybu
                </Button>
            </div>

            {/* Dialog & Alert Buttons */}
            <div style={{ display: 'flex', gap: '1rem' }}>
                <Button 
                    icon="layout-popover" 
                    onClick={() => setIsDialogOpen(true)}
                >
                    Otvoriť Konfiguračný Dialóg
                </Button>
                <Button 
                    intent={Intent.WARNING} 
                    icon="trash" 
                    onClick={() => setIsAlertOpen(true)}
                >
                    Vymazať Dáta
                </Button>
            </div>

            {/* Blueprint Dialog */}
            <Dialog 
                title="Nastavenia Systému" 
                isOpen={isDialogOpen} 
                onClose={() => setIsDialogOpen(false)}
                icon="settings"
                canOutsideClickClose={true}
            >
                <DialogBody>
                    <p style={{ margin: 0 }}>
                        Tu môžete kódovať zložité formuláre alebo nastavenia. BlueprintJS dialógy sú 
                        vysoko prispôsobiteľné a podporujú hlboké vnorenie.
                    </p>
                </DialogBody>
                <DialogFooter
                    actions={
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                            <Button onClick={() => setIsDialogOpen(false)}>Zrušiť</Button>
                            <Button intent={Intent.PRIMARY} onClick={() => {
                                setIsDialogOpen(false);
                                showToast(Intent.PRIMARY, "Nastavenia boli uložené.");
                            }}>
                                Uložiť zmeny
                            </Button>
                        </div>
                    }
                />
            </Dialog>

            {/* Blueprint Alert */}
            <Alert
                cancelButtonText="Zrušiť"
                confirmButtonText="Vymazať navždy"
                intent={Intent.DANGER}
                isOpen={isAlertOpen}
                onCancel={() => setIsAlertOpen(false)}
                onConfirm={() => {
                    setIsAlertOpen(false);
                    showToast(Intent.SUCCESS, "Dáta boli vymazané.");
                }}
            >
                <p>
                    Ste si istý, že chcete vymazať tieto záznamy? Táto akcia je nevratná a 
                    ovplyvní všetkých užívateľov v systéme.
                </p>
            </Alert>
        </div>
    );
}

export default FeedbackDemo;
