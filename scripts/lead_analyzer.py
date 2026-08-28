#!/usr/bin/env python3
"""
Lisos by Jú - Hair Diagnostic & Marketing Analytics Engine
Calculates lead qualification, time/financial savings vs. traditional hair routines,
and generates salon marketing metrics.
"""

import sys
import json

def calculate_hair_savings(sessions_per_week, minutes_per_session, monthly_product_cost_usd):
    """
    Calculates time and money spent in 4 months (duration of 1 Lisos by Jú treatment)
    using daily flat irons/blowouts vs. Lisos by Jú.
    """
    weeks = 17.33  # ~4 months
    total_sessions = sessions_per_week * weeks
    total_minutes = total_sessions * minutes_per_session
    total_hours = round(total_minutes / 60, 1)
    
    # Financial cost of heat protector, daily serums, weekly salon blowouts
    total_product_cost = monthly_product_cost_usd * 4
    
    # Lisos by Jú stats
    treatment_duration_months = 4
    daily_styling_time_with_lisos_minutes = 5  # Just gentle brush
    lisos_total_hours = round((total_sessions * daily_styling_time_with_lisos_minutes) / 60, 1)
    
    hours_saved = round(total_hours - lisos_total_hours, 1)
    
    return {
        "traditional_hours_spent_4_months": total_hours,
        "lisos_hours_spent_4_months": lisos_total_hours,
        "hours_saved_in_4_months": max(0, hours_saved),
        "days_of_life_saved": round(hours_saved / 24, 1),
        "product_cost_saved_usd": round(total_product_cost * 0.75, 2)
    }

def analyze_diagnostic(hair_type, chemical_history, frizz_level, washing_frequency):
    """
    Determines customized treatment recommendations and photon LED exposure intensity.
    """
    recommendations = {
        "treatment_type": "Alisado Orgánico Fotónico 100% Libre de Formol",
        "uv_photon_duration_minutes": 15,
        "temperature_celsius": 210,
        "estimated_salon_duration_hours": 3.0,
        "root_retouch_recommended_weeks": 16,
        "aftercare_routine": "Champú sin sal + Mascarilla de nutrición cada 15 días"
    }
    
    if frizz_level in ["alto", "extremo"]:
        recommendations["uv_photon_duration_minutes"] = 20
        recommendations["temperature_celsius"] = 220
        recommendations["estimated_salon_duration_hours"] = 3.5
        
    if chemical_history in ["decolorado", "mechas", "tinte"]:
        recommendations["temperature_celsius"] = 190
        recommendations["special_prep"] = "Blindaje y plex reconstructor antes de la alineación"
        recommendations["aftercare_routine"] = "Kit Post-Tratamiento Reconstructor Lisos by Jú"
        
    if hair_type in ["afro", "muy_rizado"]:
        recommendations["estimated_salon_duration_hours"] = 4.0
        recommendations["root_retouch_recommended_weeks"] = 14
        
    return recommendations

if __name__ == "__main__":
    if len(sys.argv) > 1:
        try:
            input_data = json.loads(sys.argv[1])
            action = input_data.get("action", "savings")
            
            if action == "savings":
                res = calculate_hair_savings(
                    sessions_per_week=input_data.get("sessions_per_week", 4),
                    minutes_per_session=input_data.get("minutes_per_session", 45),
                    monthly_product_cost_usd=input_data.get("monthly_product_cost_usd", 60)
                )
                print(json.dumps({"status": "success", "data": res}))
            elif action == "diagnostic":
                res = analyze_diagnostic(
                    hair_type=input_data.get("hair_type", "ondulado"),
                    chemical_history=input_data.get("chemical_history", "natural"),
                    frizz_level=input_data.get("frizz_level", "alto"),
                    washing_frequency=input_data.get("washing_frequency", "3_veces")
                )
                print(json.dumps({"status": "success", "data": res}))
        except Exception as e:
            print(json.dumps({"status": "error", "message": str(e)}))
    else:
        # Default run demo
        demo_savings = calculate_hair_savings(4, 45, 60)
        print(json.dumps({"status": "success", "data": demo_savings}, indent=2))
