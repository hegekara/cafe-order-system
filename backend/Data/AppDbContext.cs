using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Order>    Orders     => Set<Order>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Table>    Tables     => Set<Table>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Order>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Description).HasMaxLength(1000);

            entity.HasOne(e => e.Category)
                  .WithMany()
                  .HasForeignKey(e => e.CategoryId)
                  .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(e => e.Table)
                  .WithMany()
                  .HasForeignKey(e => e.TableId)
                  .OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<Category>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
        });

        modelBuilder.Entity<Table>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(20);
            entity.HasIndex(e => e.Name).IsUnique();
        });

        modelBuilder.Entity<Category>().HasData(
            new Category { Id = 1, Name = "Hamburger" },
            new Category { Id = 2, Name = "Soup" },
            new Category { Id = 3, Name = "Dessert" },
            new Category { Id = 4, Name = "Drink" },
            new Category { Id = 5, Name = "Salad" },
            new Category { Id = 6, Name = "Pizza" },
            new Category { Id = 7, Name = "Pasta" },
            new Category { Id = 8, Name = "Sandwich" }
        );

        modelBuilder.Entity<Table>().HasData(
            new Table { Id = 1, Name = "M1" },
            new Table { Id = 2, Name = "M2" },
            new Table { Id = 3, Name = "M3" },
            new Table { Id = 4, Name = "M4" },
            new Table { Id = 5, Name = "B1" },
            new Table { Id = 6, Name = "B2" },
            new Table { Id = 7, Name = "B3" },
            new Table { Id = 8, Name = "B4" }
        );
    }
}