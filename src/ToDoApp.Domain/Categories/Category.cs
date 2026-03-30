using System;
using Volo.Abp.Domain.Entities.Auditing;

namespace ToDoApp.Categories;

// AuditedEntity sayesinde "ne zaman oluşturuldu, kim oluşturdu" bilgileri otomatik tutulur.
public class Category : AuditedEntity<Guid>
{
    public string Name { get; set; }  // Örn: Ders, Staj, Kişisel
    public string Color { get; set; } // Örn: #ffb703 (Hardal Sarısı)
    public Guid? UserId { get; set; } //Kategorinin sahibi olan kullanıcı
}