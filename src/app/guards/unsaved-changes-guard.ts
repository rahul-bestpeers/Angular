import { CanDeactivateFn } from '@angular/router';

export const unsavedChangesGuard: CanDeactivateFn<any> = (
  component
  // currentRoute,
  // currentState,
  // nextState,
) => {
  if(component.hasUnsavedChanges){
    return confirm("Have unsaved changes. Are you sure want to leave")
  }
  return true
};
