import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MehfilSimulator } from '../simulators/mehfil/MehfilSimulator';
import { EGovSimulator } from '../simulators/egov/EGovSimulator';
import { missions } from '../data/missions';
import { MissionEngine } from '../engine/missionEngine';

describe('Mehfil Social Simulator (Phase N5)', () => {
  const mission = missions['mehfil-privacy-check'];
  const firstStep = mission.steps[0];

  it('renders Mehfil feed with audience trigger and family post', () => {
    const onEvent = vi.fn();
    const { container } = render(
      <MehfilSimulator
        currentStep={firstStep}
        onEvent={onEvent}
        lang="en"
      />
    );

    expect(screen.getAllByText(/Mehfil/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Areeba \(Daughter\)/i)).toBeInTheDocument();

    const trigger = container.querySelector('[data-target="audience-selector-trigger"]') as HTMLButtonElement;
    expect(trigger).toBeTruthy();
    fireEvent.click(trigger);

    expect(onEvent).toHaveBeenCalledWith({
      type: 'tap',
      targetId: 'audience-selector-trigger',
    });
  });

  it('allows selecting Family Only audience option', () => {
    const onEvent = vi.fn();
    const { container } = render(
      <MehfilSimulator
        currentStep={firstStep}
        onEvent={onEvent}
        lang="en"
      />
    );

    // Open dropdown
    const trigger = container.querySelector('[data-target="audience-selector-trigger"]') as HTMLButtonElement;
    fireEvent.click(trigger);

    // Click Family Only option by data-target
    const familyOption = container.querySelector('[data-target="audience-select-family"]') as HTMLButtonElement;
    expect(familyOption).toBeTruthy();
    fireEvent.click(familyOption);

    expect(onEvent).toHaveBeenCalledWith({
      type: 'select',
      targetId: 'audience-select-family',
      value: 'family',
    });
  });
});

describe('eGov Portal Citizen Services Simulator (Phase N5)', () => {
  const mission = missions['egov-bill-check'];
  const firstStep = mission.steps[0];

  it('renders service directory and selects utility bills', () => {
    const onEvent = vi.fn();
    const { container } = render(
      <EGovSimulator
        currentStep={firstStep}
        onEvent={onEvent}
        lang="en"
      />
    );

    expect(screen.getByText(/eGov Citizen Portal/i)).toBeInTheDocument();
    expect(screen.getByText(/Utility Bill Status & Verification/i)).toBeInTheDocument();

    const selectBtn = container.querySelector('[data-target="egov-select-bills"]') as HTMLButtonElement;
    expect(selectBtn).toBeTruthy();
    fireEvent.click(selectBtn);

    expect(onEvent).toHaveBeenCalledWith({
      type: 'tap',
      targetId: 'egov-select-bills',
    });
  });
});

describe('Mission Engine with New Simulators (Phase N5)', () => {
  it('advances through mehfil-privacy-check mission correctly', () => {
    const engine = new MissionEngine(missions['mehfil-privacy-check']);
    expect(engine.getStepIndex()).toBe(0);

    // Step 0: Tap audience selector trigger
    const res0 = engine.handleEvent({
      type: 'tap',
      targetId: 'audience-selector-trigger',
    });
    expect(res0.type).toBe('advance');
    expect(engine.getStepIndex()).toBe(1);

    // Step 1: Select Family Only
    const res1 = engine.handleEvent({
      type: 'select',
      targetId: 'audience-select-family',
      value: 'family',
    });
    expect(res1.type).toBe('advance');
    expect(engine.getStepIndex()).toBe(2);

    // Step 2: Like Areeba's post
    const res2 = engine.handleEvent({
      type: 'tap',
      targetId: 'mehfil-like-post',
    });
    expect(res2.type).toBe('completed');
  });
});
